// Fittings, circuits and respiratory accessories. Local Y runs down.
window.smsAccessory=function(i){
 const T=THREE;
 const {block:b,disc:d,rod:r,ring,rail,pipe:p,corrugated,ball,grid,build,turn,skin,rect,part}=smsModelKit(i);
 const S=[-1,1], C='chrome', M='steel', W='white', B='leather', K='rubber', G='graphite', P='pearl',A='clear',O='opal';
 let heading=.38,elevation=.23;
 function port(x,y,z,X,Y,Z,R,m=K){
   const pt=t=>[x+t*X,y+t*Y,z+t*Z];
   r(m,pt(0),pt(1),R,R*.94);
   r(m,pt(.12),pt(.21),R*1.16);
   r(m,pt(.91),pt(1),R*1.035);
   r(m===A?'glass':K,pt(1),pt(1.005),R*.71);
 }
 function gauge(x,y,z,R){
   d(M,x,y,z,R,19);d(W,x,y,z+10,R*.94,3);ring(C,x,y,z+12,R*.94,2);
   for(let j=0;j<=32;j++){
     const t=.75*Math.PI+j*.046875*Math.PI;
     b(G,x+R*.79*Math.cos(t),y+R*.79*Math.sin(t),z+12,j%4?3:8,.98,1,0,t);
   }
   b(K,x-R*.22,y-R*.14,z+14,R*1.05,2,2,0,.56);d(G,x,y,z+16,4,3);
   d(A,x,y,z+18,R*.94,2);
 }

 // Trace each limb in catalogue coordinates. Depth changes at crossings
 // keep the corrugations clear of the other hose when viewed edge-on.
 function circuit(){
   const radius=[11,9,15,16,15][i-37];
   const polymer=['aqua','mist','circuitBlue','ice','ice'][i-37];
   const at=(a,b,f)=>a.map((v,k)=>v+(b[k]-v)*f);
   const band=(m,a,b,f,size,width=1.8)=>{
     const len=Math.hypot(...a.map((v,k)=>b[k]-v));
     r(m,at(a,b,f-width/(2*len)),at(a,b,f+width/(2*len)),size,size,32);
   };
   function limb(start,points,end){
     part('hose');
     corrugated(polymer,points,radius);
     for(const [a,b] of [[points[0],start],[points[points.length-1],end]]){
       r(polymer,at(a,b,-.05),b,radius*.89,radius*.94);
       for(const k of [.09,.69,.91])band(polymer,a,b,k,radius*1.01,2.3);
       band('glass',a,b,1,radius*.76,.9);
     }
   }
   // Each water trap joins two cuffs at their exact end coordinates.
   function trap(name,hub,tip,left,right,mat){
     part(name);
     const R=radius*1.6;
     for(const end of [left,right]){
       r(mat,hub,end,radius*.69,radius*.82);
       band(mat,hub,end,.82,radius*.93);
     }
     ball(mat,...hub,radius*1.1);
     const neck=at(hub,tip,.21);
     r(mat,hub,neck,radius*.85,R);
     r(mat,neck,tip,R,R*.94,48);
     r(mat,at(hub,tip,.24),at(hub,tip,.94),R*.84,R*.81,36);
     for(const f of [.22,.29,.95,1])band(mat,hub,tip,f,R*1.025,2.1);
     r(mat,at(hub,tip,.25),at(hub,tip,.83),R*.4,R*.31);
     const a=new T.Vector3(...hub),axis=new T.Vector3(...tip).sub(a);
     const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.clone().normalize());
     const spring=Array.from({length:109},(_,k)=>{
       const t=k/108,angle=18*Math.PI*t;
       return new T.Vector3(Math.cos(angle)*R*.43,axis.length()*(.33+.42*t),Math.sin(angle)*R*.43).applyQuaternion(q).add(a).toArray();
     });
     p(mat==='tint'?'amber':'zinc',spring,.76,116,6);
   }
   function elbow(left,right,joint,bend,out){
     part('cuff');
     const size=radius*.88;
     for(const a of [left,right]){
       r(A,a,joint,size,size*.92);band(O,a,joint,.12,size*1.12,2.2);
     }
     for(const [a,b] of [[joint,bend],[bend,out]]){
       r(A,a,b,size,size);band(A,a,b,.82,size*1.1);
       r(A,a,b,size*.7);band(O,a,b,.91,size*1.01,1.3);
       ball(A,...a,size*1.08);
     }
     band(O,bend,out,1,size*1.08,1.5);
     band('glass',bend,out,1.02,size*.78,.85);
     const cap=at(joint,bend,.38);
     r(O,cap,[cap[0],cap[1],cap[2]+size*1.4],size*.39);
     d(O,cap[0],cap[1],cap[2]+size*1.5,size*.57,2.4);
   }
   heading=-.035;elevation=.055;
   if(i===38){
     const a=[252,87,10],b=[283,73,10],c=[269,165,-19],e=[296,150,-19];
     const l=[364,371,14],h=[369,398,14];
     trap('trap',[266,67,10],[250,6,10],a,b,A);
     trap('trapB',[282,146,-19],[269,86,-19],c,e,A);
     limb(a,[[239,109,10],[219,171,10],[209,254,10],[191,324,9]],[184,347,9]);
     limb(b,[[306,80,10],[360,118,10],[399,196,10],[403,274,10],[371,326,10],[324,347,10]],[300,350,10]);
     limb(e,[[320,155,-19],[365,182,-19],[387,249,-19],[368,302,-19],[316,323,-19],[274,307,-19],[246,285,-19]],[227,269,-19]);
     limb(c,[[254,184,-19],[216,256,-19],[217,346,-19],[243,388,-12],[290,410,8],[344,405,14]],h);
     limb([142,300,-21],[[129,279,-21],[111,202,-21],[131,163,-21],[162,164,-21],[183,214,-21],[174,286,-21],[142,316,-21],[104,276,-21],[88,210,-21],[101,157,-21],[135,134,-21],[175,147,-21],[201,210,-37],[224,309,-52],[273,362,-24],[338,374,14]],l);
     part('hose');r(A,[184,347,9],[178,370,9],6.5);
     band(O,[184,347,9],[178,370,9],.9,7,1.6);
     elbow(l,h,[380,382,14],[405,373,14],[402,345,14]);
   }else if(i===39){
     const a=[92,139,4],b=[136,91,4],l=[408,226,2],h=[435,253,2];
     trap('trap',[106,101,4],[45,26,4],a,b,'tint');
     limb(a,[[79,183,4],[66,284,4],[98,388,4],[164,430,4],[256,425,4],[346,374,4],[411,291,2]],h);
     limb(b,[[180,75,4],[277,56,4],[336,88,4],[366,169,4],[347,252,4],[294,317,5],[226,348,4],[168,334,4]],[130,318,4]);
     limb([298,125,6],[[257,140,6],[195,171,6],[158,234,6],[172,289,6],[231,310,6],[294,270,6],[331,178,6],[303,101,12],[252,94,6],[182,121,6],[126,179,6],[102,274,6],[133,357,6],[198,393,6],[282,378,6],[353,319,5],[386,264,2]],l);
     part('hose');r(polymer,[175,124,6],[250,95,6],14.8);
     for(const f of [.1,.49,.55,.9])band(f===.49?'bluegrey':polymer,[175,124,6],[250,95,6],f,16.1,3);
     elbow(l,h,[435,209,2],[460,163,2],[432,141,2]);
   }else if(i===37){
     const a=[279,67,2],b=[383,113,2],l=[264,406,0],h=[300,380,0];
     trap('trap',[339,73,2],[420,13,2],a,b,A);
     limb(a,[[218,67,2],[114,90,2],[40,141,2],[17,214,2],[53,280,2],[146,353,2],[206,384,0]],l);
     limb(b,[[420,154,2],[438,213,2],[406,268,2],[335,301,2],[220,305,2],[129,287,2],[85,230,2],[95,171,2]],[116,136,2]);
     limb([253,115,-3],[[206,136,-3],[142,168,-3],[117,214,-3],[154,266,-3],[270,287,-29],[366,262,-29],[407,209,-29],[395,158,-29],[328,115,-29],[242,85,-29],[124,113,-29],[60,164,-29],[50,226,-29],[107,298,-29],[249,351,0]],h);
     part('hose');r(A,[253,115,-3],[281,104,-3],10.3);r(A,[116,136,2],[130,114,2],10);
     elbow(l,h,[322,404,0],[393,433,0],[431,415,0]);
   }else if(i===40){
     const l=[370,89,28],h=[402,119,28];
     limb(l,[[337,121,28],[239,232,28],[163,285,28],[98,279,26],[55,220,0],[68,130,-20],[126,56,-23],[193,75,-23],[291,236,-23],[346,386,-23]],[352,428,-23]);
     limb(h,[[364,163,28],[254,270,28],[144,331,28],[45,297,16],[18,199,-18],[63,87,-56],[159,29,-62],[262,98,-62],[371,251,-62],[424,320,-62]],[451,351,-62]);
     elbow(l,h,[397,82,28],[422,55,28],[411,26,28]);
   }else{
     const l=[254,61,22],h=[291,81,22];
     limb(l,[[220,87,22],[98,172,22],[19,272,22],[36,371,20],[126,428,15],[217,402,8],[263,309,-15],[230,206,-24],[139,83,-24]],[111,51,-24]);
     limb(h,[[263,124,22],[143,216,22],[62,297,22],[104,380,19],[187,378,4],[217,303,-18],[157,197,-24],[69,89,-24]],[41,55,-24]);
     limb([335,72,-12],[[333,109,-12],[310,241,-12],[296,366,-12],[333,413,-12],[425,417,-12],[477,366,-12],[452,261,-12],[377,89,-12]],[363,48,-12]);
     elbow(l,h,[285,52,22],[311,26,22],[275,9,22]);
   }
 }
    if(i<=41)circuit();
    else if(i===46){
      heading=-.12;elevation=.18;
      const path=[[49,355,0],[54,239,-9],[129,119,-28],[244,89,-33],[345,132,-19],[364,212,2],[296,276,13],[166,272,18],[109,212,23],[136,126,30],[259,87,36],[371,120,43],[371,214,48],[302,276,56],[159,287,66],[48,234,70],[51,142,63],[158,42,15],[273,34,-20],[385,111,-50],[421,215,-53],[394,302,-45],[330,346,-40]];
      part('hose');p('sand',path,10,334,14);p(A,path,15,334,18);
      part('cuff');
      r(A,[30,358,0],[119,358,0],18);r(O,[43,358,0],[118,358,0],12);
      r('smoke',[119,286,0],[119,422,0],22);
      for(const y of [286,313,372,388,420])r(M,[119,y,0],[119,y+3,0],23);
      r(G,[119,388,0],[119,418,0],24);
      r(A,[119,329,0],[161,322,0],8);
      d(O,119,328,24,7,15);
    }else if(i===54){
      heading=.06;elevation=.09;
      part('hose');
      corrugated(P,[[251,100,0],[263,154,0],[242,206,0],[211,260,0],[190,311,0]],14.5);
      part('cuff');r('aqua',[251,102,0],[242,70,0],12,10);
      r('aqua',[249,94,0],[247,89,0],19);
      r('aqua',[192,305,0],[187,318,0],16);
      r(W,[187,316,0],[173,350,0],14);
      r(W,[137,335,0],[210,366,0],17);
      r(O,[199,361,0],[236,377,0],22,20);
      r(O,[144,337,0],[114,326,0],8);
      r(W,[154,340,0],[143,370,0],7);
      part('disc');
      ball(O,324,206,0,60,47,17);ball(A,324,206,14,51,40,24);
      d(O,324,206,37,17,14);
    }else if(i===52){
      heading=.12;elevation=.16;
      function hose(points,mat){
        part('hose');p(mat,points,6.1,160,15);
        part('cuff');
        const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
        for(const t of [0,1]){
          const unit=path.getTangent(t).multiplyScalar(t?1:-1);
          const at=d=>path.getPoint(t).addScaledVector(unit,d).toArray();
          r(K,at(-4),at(28),11,8);
          for(const k of [1,6,11])r(K,at(k),at(k+2),12);
          r(K,at(22),at(29),9);r('glass',at(29),at(29.1),5.4);
        }
      }
        hose([[92,70,0],[72,28,0],[47,-49,14],[-33,-65,19],[-57,-21,15],[-8,17,12],[60,9,8],[81,-34,1],[45,-77,-8],[-31,-81,-9],[-67,-39,-15],[-36,2,-22],[40,11,-27],[78,-41,-26],[38,-88,-20],[-29,-117,-13]],K);
        port(65,74,0,63,0,0,11);port(94,74,0,0,23,28,17);d(M,126,74,0,6,22);
        r(K,[-62,74,0],[71,74,0],8);
        for(let j=0;j<16;j++)r(G,[6+3.7*j,74,0],[8+3.7*j,74,0],11);
        part('bag');ball(B,-76,74,0,72,33,24);port(-140,74,0,-21,0,0,6);ring(K,-167,74,0,6,2);
        for(const q of S)p('thread',[[-145,74,0],[-86,74+q*28,12],[-24,74+q*20,11],[0,74,0]],1.5);
    }else if(i===43){
      turn(B,0,0,0,[[0,-163],[23,-163],[24,-131],[38,-115],[60,-76],[77,-21],[81,32],[74,87],[52,122],[23,147],[5,151],[0,151]]);
      part('port');port(0,-128,0,0,-51,0,24,G);
      part('base');ring(K,0,159,0,13,4);
      for(const s of S)p(K,[[s*23,-133,0],[s*60,-76,0],[s*81,32,0],[s*74,87,0],[s*22,147,0]],2.1);
    }else if(i===59){
      for(const s of [1,.66]){
        const y=s===1?-76:94,x=s===1?0:58;
        part('bag');ball(K,x,y,0,105*s,87*s,78*s);
        for(const k of S){
          port(x+k*84*s,y,0,k*61*s,0,0,24*s,K);
          for(const t of [90,107,130])r(G,[x+k*t*s,y,0],[x+k*(t+4)*s,y,0],25*s);
          p('thread',[[x-100*s,y,0],[x-65*s,y+k*45*s,46*s],[x+54*s,y+k*51*s,46*s],[x+98*s,y,0]],2);
        }
        part('mask');port(x+143*s,y,0,42*s,0,0,20*s,'yellow');
        r(G,[x+173*s,y,0],[x+173*s,y+18*s,30*s],14*s);
        ball(B,x+173*s,y+28*s,32*s,47*s,36*s,22*s);
        d(K,x+173*s,y+28*s,53*s,29*s,4,1.42);
        const g=x+173*s;
        p(K,Array.from({length:41},(_,j)=>[g+44*s*Math.cos(.15708*j),y+28*s+32*s*Math.sin(.15708*j),47*s]),6*s,60);
      }
      part('hose');p(O,[[-141,-76,0],[-190,-62,0],[-193,51,0],[-147,93,0],[-35,94,0]],15);
    }else if(i===44){
      // A flexible triangular mask with a recessed seal.
      const edge=(a,t)=>[(92+23*Math.sin(a))*Math.cos(a)*t,105*Math.sin(a)*t,0];
      grid(B,66,24,(u,v)=>{
        const [x,y]=edge(u*2*Math.PI,1-v*.73);
        return [x,y-21*v,-89*Math.sin(v*1.57)];
      });
      part('rim');for(const q of [.82,1]){
        const loop=Array.from({length:65},(_,k)=>edge(k*Math.PI/32,q));
        p(K,loop,14,94,18);
      }
      part('port');port(0,-21,-83,0,-21,-62,27,G);heading=2.67;
    }else if(i===53){
      for(const s of S)ring(K,s*89,-37,0,68,7);
      part('grid');d(O,0,106,0,54,24);ring(P,0,106,13,52,2);d(W,109,115,0,20,12);
      for(let j=-6;j<=6;j++)b(P,j*7,106,13,1,Math.sqrt(54**2-(j*7)**2)*2,1);
    }else if(i===45){
      for(const s of S){
        const x=s*102,h=s<0?229:134;
        part('base');b(G,x,0,0,178,h,119,6);b(K,x,-h/2,0,182,26,123,4);
        for(const k of S){
          part(k===1?'plus':'minus');b(k===1?'red':K,x+k*63,-h/2-14,31,24,8,28,3);
          b(M,x+63*k,-h/2-21,31,15,13,4,1);
          b(C,x+63*k,-h/2-27,36,15,3,14);
        }
        part('base');b(K,x,h/2-4,0,179,8,119,2);
      }
    }else if(i===55){
      elevation=.48;
      for(let j=0;j<6;j++){
        const x=(j-2.5)*64,R=14+j;
        port(x,-42,0,0,-63,0,R,K);r(K,[x,-46,0],[x,-11,0],R*1.34);
        if(j===3){port(0,-163,0,0,-57,0,19,K);port(0,-163,0,46,0,0,20,K);r(M,[0,-222,0],[0,-246,0],20)}
      }
      for(const s of [-1,0,1]){
        part('branch');port(s*129,85,0,0,52,0,18);
        for(const j of S){
          if(s===-1&&j===-1)continue;
          port(s*129,86,0,j*46,s===-1?0:-51,0,17);
        }
        ball(K,s*129,85,0,21);
        if(s!==-1)port(s*129,81,0,0,0,34,11);
      }
    }else if(i===56){
      heading=.82;elevation=.39;
      turn(M,-175,0,0,[[0,-20],[31,-20],[35,-13],[35,1],[28,6],[28,233],[32,236],[32,251],[20,266],[0,266]]);
      for(let j=0;j<43;j++)r(C,[-175,j*5+10,0],[-175,j*5+12,0],29);
      b(M,-175,273,0,44,28,36,5);d(K,-175,277,19,6,3);
      for(let j=0;j<5;j++){
        part('blades');const x=j*80-80,L=289-31*j;
        b(M,x,0,0,49,45,49,5);d(C,x,0,26,11,4);d(G,x,0,29,6,3);
        const at=(u,w,z)=>[x+w*(1-.55*u),16+u*L,L*(.15*u+.45*u*u*u)+z];
        for(const z of [0,4]){
          grid(M,42,4,(u,v)=>at(u,v*51-25,z));
          grid(C,42,4,(u,v)=>at(u,-21+z,-30*v*(1-u*u)));
        }
        for(const q of [-25,26])p(C,Array.from({length:33},(_,n)=>at(n/32,q,2)),3);
        r(M,at(1,-25,2),at(1,26,2),3.2);
        p('brushed',[at(0,-13,-18),at(.46,-12,-13),at(.79,-9,-8)],4);
        ball('bulb',...at(.8,-9,-8),4);
      }
    }else if(i===51){
      b('sand',0,5,0,197,294,155,17);b('trim',0,-141,0,203,16,159,8);
      r(M,[0,-148,0],[0,-181,0],18);b(M,19,-181,0,76,23,31,5);
      part('dial');d(C,0,-62,78,73,12);
      d(skin(K,1,(x,y)=>[242+1.08*x,176+.82*(y+62)]),0,-62,85,69,3);
      d(M,0,-62,91,40,13);b('purple',0,-62,104,21,64,17,8);
      part('tank');r('sand',[0,46,89],[0,156,89],53);
      r(M,[0,27,89],[0,47,89],29);
      b('purple',0,97,142,59,22,3,1);
      p(K,[[0,29,90],[34,4,114],[69,46,102],[54,75,95],[24,52,80]],2);
      part('port');for(const s of S)port(s*56,114,-69,0,0,-31,15,M);
    }else if(i===57){
      b(G,0,61,0,210,93,147,7);
      for(const s of S){
        port(s*55,58,68,0,0,56,17,M);
        r(O,[s*51,12,35],[s*51,-2,35],24);r(C,[s*51,15,0],[s*51,-39,0],8);
        for(const k of S)r(K,[s*81,105,k*52],[s*81,117,k*52],9);
      }
      part('tank');r(K,[-15,14,0],[-15,-48,0],12);
      r(A,[-15,-48,0],[-15,-138,0],46);
      for(const y of [-48,-138])r(K,[-15,y,0],[-15,y-16,0],48);
      r(C,[-15,-148,0],[-15,-205,0],15);
      part('port');port(-81,15,0,0,-89,0,18);port(-81,-43,0,-61,0,0,19);
      part('gauge');r('amber',[75,10,0],[75,-66,0],11);gauge(78,-79,7,37);
      p(K,[[48,4,0],[48,-88,0],[14,-173,0],[-14,-168,0]],7);
    }else if(i===42){
      b(G,0,-72,0,186,98,139,8);b(K,0,-121,0,179,9,135,3);
      for(const s of S){
        part('port');port(s*89,-70,0,42*s,0,0,18,M);
        port(s*31,-60,66,0,0,38,22,C);
        part('base');r(C,[s*78,-29,0],[s*78,138,0],5);
        for(const k of S)d(C,s*76,-72+k*34,71,4,3);
      }
      part('tank');for(const y of [-26,48,115]){
        r(K,[0,y,0],[0,y+17,0],72);
        r(M,[0,y+17,0],[0,y+21,0],68);
        if(y<115){r(A,[0,y+13,0],[0,y+77,0],65);r(P,[0,y+17,0],[0,y+76,0],54)}
      }
      r(G,[0,131,0],[0,152,0],37);
    }else if(i===58){
      heading=-.39;elevation=.29;
      // Wide flat flange and straight-sided transparent cup.
      turn(A,0,0,0,[[64,4],[64,110],[62,115],[0,115],[0,110],[59,110],[60,4],[64,4]]);
      for(const y of [6,109])turn(O,0,y,0,[[57,0],[65,0],[65,2.5],[57,2.5],[57,0]]);
      part('lid');
      r(A,[0,-12,0],[0,7,0],83);r(A,[0,-14,0],[0,-10,0],87);
      for(const y of [-13,3])turn(O,0,y,0,[[78,0],[86,0],[86,3],[78,3],[78,0]]);
      part('port');r(A,[0,0,0],[0,-64,0],34);ball(A,0,-62,0,34);
      for(const s of S){
        const point=t=>[s*t*76,-59-t*(s===1?67:41),-s*t*31];
        r(A,point(0),point(1),31,29);
        r(A,point(.08),point(1),25);
        for(const f of [.24,.93,1])r(O,point(f-.022),point(f),31.5);
      }
      part('spring');
      p(M,Array.from({length:265},(_,k)=>{
        const f=k/264,t=f*22*Math.PI,R=22-8*f;
        return [Math.sin(t)*R,12+53*f,Math.cos(t)*R];
      }),1.55,288,8);
      turn(A,0,0,0,[[21,3],[18,54],[7,72],[5,84],[13,109],[0,109],[0,3]]);
    }
 return smsFinishModel(build(0,0,0),i,heading,elevation);
};
