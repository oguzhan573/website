// Fittings, circuits and respiratory accessories. Local Y runs down.
window.smsAccessory=function(i){
 const T=THREE;
 const {block:b,disc:d,rod:r,ring,rail,pipe:p,ball,grid,build,turn,skin,rect,part}=smsModelKit(i);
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

    if(i<=41||i===46||i===52||i===54){
      const radius=i===46?5:i===52?7:i===54?13:i<39?11:15;
      function hose(points,mat,ribbed=true){
        part('hose');const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
        p(mat,points,radius*.87,160,15);
        if(ribbed){
          const count=Math.round(path.getLength()/(radius*.46));
          for(let j=0;j<count;j++){
            const a=path.getPointAt(j/count),q=path.getPointAt((j+.44)/count);
            r(mat,a.toArray(),q.toArray(),radius*1.12,radius*1.11,18);
          }
        }
        part('cuff');for(const t of [0,1]){
          const unit=path.getTangent(t).multiplyScalar(t?1:-1);
          const at=d=>path.getPoint(t).addScaledVector(unit,d).toArray();
          const cuff=i===52?K:i===46?'trim':i===54?'aqua':O;
          r(cuff,at(-4),at(28),radius+4,radius+1);
          for(const k of [1,6,11])r(cuff,at(k),at(k+2),radius+5);
          r(cuff,at(22),at(29),radius+2);r('glass',at(29),at(29.1),radius*.77);
          if(i===46&&t===1){d(M,...at(28),16,44);r(C,at(28),path.getPoint(1).addScaledVector(unit,28).add(new T.Vector3(41,0,0)).toArray(),8)}
        }
      }
      function trap(x,y,z){
        part('trap');r(A,[x,y,z],[x,y+82,z],24,18);r(O,[x,y+80,z],[x,y+84,z],19);
        r(P,[x,y,z],[x,y+56,z],6);r(P,[x,y,z],[x,y+17,z],27);
      }
      heading=.12;elevation=.16;
      if(i===52){
        hose([[92,70,0],[72,28,0],[47,-49,14],[-33,-65,19],[-57,-21,15],[-8,17,12],[60,9,8],[81,-34,1],[45,-77,-8],[-31,-81,-9],[-67,-39,-15],[-36,2,-22],[40,11,-27],[78,-41,-26],[38,-88,-20],[-29,-117,-13]],K,false);
        port(65,74,0,63,0,0,11);port(94,74,0,0,23,28,17);d(M,126,74,0,6,22);
        r(K,[-62,74,0],[71,74,0],8);
        for(let j=0;j<16;j++)r(G,[6+3.7*j,74,0],[8+3.7*j,74,0],11);
        part('bag');ball(B,-76,74,0,72,33,24);port(-140,74,0,-21,0,0,6);ring(K,-167,74,0,6,2);
        for(const q of S)p('thread',[[-145,74,0],[-86,74+q*28,12],[-24,74+q*20,11],[0,74,0]],1.5);
      }else if(i===54){
        hose([[0,0,0],[-20,33,0],[16,154,0],[7,213,0]],P);
        part('disc');d(O,109,116,0,46,12);ring(P,109,116,7,44,3);port(-5,224,0,49,12,0,16,O);
      }else if(i===40||i===41){
        for(const q of S){
          hose(i===41?[[q*169,-157,0],[q*210,-18,0],[q*216,119,0],[q*150,176,0],[q*68,143,0],[q*51,36,0],[q*95,-136,0]]:
          [[q*19+93,-134,22],[q*20-51,33,53],[q*19-142,80,24],[q*20-197,15,0],[q*23-143,-143,-16],[q*19-32,-146,-27],[q*19+139,146,-24]],'ice');
        }
        if(i===41)hose([[-130,-151,37],[-55,-15,37],[-25,122,37],[-93,155,57],[-161,100,74],[-102,-46,94],[0,-157,96]],'ice');
        else port(98,-145,20,25,-37,4,15,A);
      }else if(i===38){
        for(const s of S){
          hose([[s*12,-131,35],[s*79,-148,39],[s*168,-55,26],[s*157,69,-7],[s*102,122,-14],[s*31,94,-28],[s*61,-74,-42]],P);
          trap(s*162,-10,9);
        }
      }else{
        const pts=Array.from({length:103},(_,j)=>{
          const a=j*.092+.3,rad=186-j*.75;
          return [rad*Math.cos(a),rad*.8*Math.sin(a),-j*.87];
        });
        hose(pts,i===46?'sand':i===39?'sky':'aqua',i!==46);
        if(i!==46)trap(...pts[32]);
      }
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
      for(let j=-2;j<=2;j++){
        const x=j*74,R=16+j;
        port(x,-42,0,0,-63,0,R,G);port(x,-49,0,0,41,0,R*1.3);
        if(j===0)port(x,-54,0,0,0,53,15);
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
      heading=-.79;elevation=.51;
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
    }else{
      const h=i===48?95:i===49?78:116,R=i===48?48:62;
      const lid=i===49?'tint':i===58?A:O;
      turn(i===49?'smoke':A,0,0,0,[[R,0],[R*.97,h*.7],[R*.89,h*.87],[R*.76,h*.96],[R*.51,h],[0,h],[0,h-4],[R*.52,h-4],[R*.8,h*.83],[R-5,0]]);
      part('lid');for(const k of [-5,3,10])r(lid,[0,k,0],[0,k+4,0],R+8);
      if(i===58){
        part('port');r(A,[0,-6,0],[0,-46,0],27);
        for(const s of S)port(0,-32,0,s*76,-60,s*19,24,A);
        part('spring');for(let j=0;j<12;j++)r(M,[0,18+j*5,0],[0,20+j*5,0],18-j*.68);
        r(A,[0,0,0],[0,h,0],12,5);
      }else{
        if(i===48){port(-24,-31,0,-56,0,0,9,M);r(A,[-37,0,0],[-58,77,0],14)}
        ball(lid,0,-11,0,R+1,i===49?46:32,R);
        for(const s of S)port(0,-15,0,s*(R+39),0,0,14,lid);
        r(O,[0,0,0],[0,h*.63,0],16,11);
        if(i===50){
          r(O,[0,-24,0],[0,-56,0],R);
          r(M,[0,39,0],[0,45,0],R*.98);
        }
        for(let j=0;j<32;j++){
          const a=j*Math.PI/16;
          r(lid,[Math.cos(a)*R,-18,Math.sin(a)*R],[Math.cos(a)*R,1,Math.sin(a)*R],2.2);
        }
      }
    }
 return smsFinishModel(build(0,0,0),i,heading,elevation);
};
