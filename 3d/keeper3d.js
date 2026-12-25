// The Stair Keeper in 3D: one tall hooded guardian and reaper, dressed by the zone he keeps, and every shape he puts on the floor.
// Built once from boxes (keep() joins the still ones into one mesh per moving part), then only posed. Nothing is made per frame.
export function makeKeeper3(C){
 const{THREE,keep,X,Z,U,TS,TAU,ring,glow,halo,cube,line,shade,spot,boxM,api,pools}=C,{pBar}=pools;
 const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ease=u=>{u=clamp(u,0,1);return u*u*(3-2*u)},yaw=a=>Math.PI/2-a;
 /* ---------- the figure ---------- */
 // robe, cloak, trim, blade, glow
 const PAL=[['#5a6070','#3c404e','#a4a8b4','#d4dcec','#9bffb0'],['#4a6030','#31421f','#9a8a3a','#a8b48a','#c6ff4a'],['#7a6248','#56442f','#f0e6cc','#f4ecd8','#ffb060'],['#54221a','#2e1210','#ff8a2a','#ffb04a','#ffd860'],
  ['#4a76a0','#2e5074','#e8f8ff','#b8ecff','#e0ffff'],['#226a5c','#14473e','#d0a850','#5ae0b0','#60ffe0'],['#6a3470','#471f4e','#e890cc','#f4e4ec','#ff8ad0'],['#2c2458','#171236','#8a60ff','#b47cff','#d8b8ff'],
  ['#66502c','#43341c','#f0b84a','#e8d090','#fff090'],['#7c1a2c','#4a0c1a','#e8c068','#e04a4a','#ff5a5a'],['#c09a60','#8a6a3c','#30c0ac','#f4d080','#40ffe0'],['#35507e','#202f52','#8ad8ff','#dff0ff','#fff8a0'],['#242a52','#121530','#ffd060','#ffecac','#ffffff']];
 const lit=(w,h,d,c)=>new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:c,toneMapped:false}));
 const add=(to,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{m.position.set(x,y,z);m.rotation.set(rx,ry,rz);to.add(m);return m};
 const B=(to,w,h,d,c,x,y,z,rx,ry,rz)=>add(to,boxM(w,h,d,c),x,y,z,rx,ry,rz),L=(to,w,h,d,c,x,y,z,rx,ry,rz)=>add(to,lit(w,h,d,c),x,y,z,rx,ry,rz);
 const grp=(to,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);to&&to.add(g);return g};
 function mk(zi){const[robe,cloak,trim,blade,gl]=PAL[zi],g=grp(null),fl=grp(g),body=grp(fl),torso=grp(body),head=grp(torso,0,2.95,0),armR=grp(torso,-.86,2.62,0),armL=grp(torso,.86,2.62,0),hand=grp(armR,0,-1.2,.04),wpn=grp(hand),lamp=grp(wpn,0,1.82,.5),bl=grp(wpn),tatters=[],spin=[];
  // skirt, chest, belt
  B(body,1.5,.34,1.1,cloak,0,.62,0);B(body,1.26,.62,.94,robe,0,1.06,0);B(body,1.0,.5,.76,robe,0,1.55,0);B(body,.3,1.1,.08,trim,0,1.1,.5);
  B(torso,1.28,.86,.8,robe,0,2.28,0);B(torso,1.5,.34,.9,robe,0,2.66,0);B(torso,1.04,.2,.82,trim,0,1.84,0);B(torso,.3,.28,.12,trim,0,1.84,.44);B(torso,.94,.14,.6,trim,0,2.86,.04);
  // cloak and hem tatters: each hangs from its top and sways
  for(let i=0;i<7;i++){const k=i-3,h=2.3-(i%2)*.45,p=grp(torso,k*.25,2.7,-.48-Math.abs(k)*-.02);B(p,.27,h,.09,i%2?cloak:robe,0,-h/2,0);B(p,.14,.36,.08,cloak,(i%3-1)*.05,-h-.14,0);tatters.push(p)}
  for(let i=0;i<8;i++){const a=i*TAU/8+.4,h=.34+(i%3)*.14,p=grp(body,Math.sin(a)*.66,.55,Math.cos(a)*.48);B(p,.24,h,.1,cloak,0,-h/2,0,0,a,0);tatters.push(p)}
  // hood and the dark inside it
  B(head,.62,.6,.44,'#07050a',0,.3,.04);B(head,.94,.94,.34,robe,0,.34,-.3);B(head,.18,.82,.62,robe,-.4,.3,.04);B(head,.18,.82,.62,robe,.4,.3,.04);B(head,.98,.2,.82,robe,0,.76,0);B(head,.9,.12,.2,trim,0,.66,.4);B(head,.46,.34,.5,cloak,0,.82,-.46,-.5,0,0);
  L(head,.16,.11,.08,gl,-.15,.34,.27);L(head,.16,.11,.08,gl,.15,.34,.27);
  // arms: wide sleeves and bone hands
  for(const[a,s]of[[armR,-1],[armL,1]]){B(a,.4,.8,.44,robe,0,-.36,0);B(a,.54,.42,.56,cloak,0,-.86,0);B(a,.56,.09,.58,trim,0,-1.07,0);B(a,.22,.26,.22,'#e8dcc4',0,-1.24,.02);for(let k=-1;k<=1;k++)B(a,.05,.2,.05,'#e8dcc4',k*.07,-1.42,.06)}
  // the key scythe: a long pole, a curved blade in front, a stair-shaped key bit behind, a lantern under the blade
  B(wpn,.15,3.9,.15,'#4a3426',0,.45,0);B(wpn,.22,.16,.22,trim,0,2.42,0);B(wpn,.2,.12,.2,trim,0,.34,0);B(wpn,.2,.12,.2,trim,0,-.34,0);
  B(bl,.13,.42,.72,blade,0,2.34,.42);B(bl,.12,.36,.66,blade,0,2.22,1.02,.3,0,0);B(bl,.11,.28,.58,blade,0,1.96,1.5,.7,0,0);B(bl,.09,.18,.44,blade,0,1.58,1.82,1.15,0,0);
  L(bl,.06,.07,.7,gl,0,2.12,.44);L(bl,.06,.07,.62,gl,0,2.02,.98,.3,0,0);L(bl,.05,.07,.52,gl,0,1.8,1.4,.7,0,0);
  B(wpn,.18,.62,.3,trim,0,2.34,-.3);B(wpn,.18,.42,.3,trim,0,2.24,-.6);B(wpn,.18,.22,.3,trim,0,2.14,-.9);
  for(const[w,h,y,z]of[[.12,.1,-1.5,0],[.12,.1,-1.98,0],[.12,.48,-1.74,-.2],[.12,.48,-1.74,.2]])B(wpn,w,h,h>.2?.1:.5,trim,0,y,z);
  B(lamp,.05,.36,.05,'#8a8692',0,-.16,0);B(lamp,.42,.08,.42,trim,0,-.36,0);B(lamp,.42,.08,.42,trim,0,-.82,0);for(const x of[-.18,.18])for(const z of[-.18,.18])B(lamp,.05,.42,.05,trim,x,-.59,z);L(lamp,.24,.3,.24,gl,0,-.59,0);
  bl.rotation.y=-Math.PI/2;bl.scale.set(1.35,1.15,1.35);bl.position.y=-.33; /* the blade reaches out to the side so it reads from above */
  dress(zi,{torso,body,head,wpn:bl,lamp,spin,robe,cloak,trim,blade,gl});
  g.userData={fl,body,torso,head,armR,armL,hand,wpn,bl,lamp,tatters,spin,zi,gl,cur:null};return g}
 // What the zone puts on him: shoulders, headgear, something on his back and on the blade. Each has its own outline.
 function dress(zi,{torso,head,wpn,spin,robe,cloak,trim,blade,gl}){const both=f=>{f(-1);f(1)},sh=(w,h,d,c,y=2.92,x=.9)=>both(s=>B(torso,w,h,d,c,s*x,y,0));
  switch(zi){
  case 0:both(s=>{B(torso,.6,.8,.3,'#8a8e9a',s*.98,3.06,0,0,0,-s*.2);B(torso,.4,.2,.3,'#8a8e9a',s*1.06,3.54,0,0,0,-s*.2);B(torso,.08,.34,.04,'#3c404e',s*.99,3.14,.18,0,0,-s*.2);B(torso,.22,.08,.04,'#3c404e',s*1.0,3.2,.18,0,0,-s*.2)});B(head,.1,.62,.1,trim,0,1.24,0);B(head,.38,.1,.1,trim,0,1.34,0);break;
  case 1:sh(.66,.3,.86,'#6a7a3a');both(s=>B(torso,.3,.16,.5,'#8ab83a',s*.9,3.12,.1));B(torso,.3,2.0,.3,'#7a7460',.42,3.0,-.7);B(torso,.3,.3,.8,'#7a7460',.42,4.0,-.4);L(torso,.2,.2,.06,gl,.42,4.0,.02);B(torso,.24,1.4,.24,'#7a7460',-.46,2.8,-.66);
   for(const[y,z]of[[2.95,-.2],[2.6,-.2],[2.78,-.02],[2.78,-.38]])B(wpn,.24,.1,.1,'#c84a3a',0,y,z);L(head,.08,.22,.08,gl,.36,-.02,.4);L(torso,.08,.3,.08,gl,-.7,2.2,.46);break;
  case 2:both(s=>{B(torso,.62,.56,.66,'#f0e6cc',s*.98,2.96,.04);L(torso,.14,.14,.04,'#1a1208',s*.86,3.0,.39);L(torso,.14,.14,.04,'#1a1208',s*1.1,3.0,.39);B(torso,.3,.12,.1,'#f0e6cc',s*.98,2.64,.34);B(head,.2,.5,.2,'#f0e6cc',s*.56,.96,0,0,0,-s*.5);B(head,.14,.46,.14,'#f0e6cc',s*.8,1.34,0,0,0,-s*.12)});
   for(let k=0;k<3;k++)both(s=>B(torso,.46,.09,.08,'#f0e6cc',s*.34,2.5-k*.22,.43,0,0,s*.18));B(torso,.1,.8,.08,'#f0e6cc',0,2.3,.44);for(let k=0;k<4;k++)B(wpn,.2,.12,.2,'#f0e6cc',0,.7+k*.34,0);break;
  case 3:both(s=>{B(torso,.8,.3,.7,'#55505a',s*1.06,3.06,0);B(torso,.4,.24,.5,'#3a363e',s*1.0,2.82,0);B(torso,.3,.16,.3,'#55505a',s*1.52,3.1,0);L(torso,.5,.06,.4,'#ff7a1a',s*1.04,3.23,0)});
   for(const[x,h]of[[-.36,.46],[-.18,.3],[0,.64],[.18,.34],[.36,.5]])L(head,.13,h,.13,x?'#ff8a2a':'#ffd860',x,.86+h/2,0);B(torso,.5,1.3,.5,'#3a2a28',0,3.1,-.72);L(torso,.34,.16,.34,'#ff9a3a',0,3.82,-.72);for(let k=0;k<3;k++)L(torso,.08,.4,.05,'#ff7a1a',(k-1)*.3,1.5+k*.06,.52);break;
  case 4:both(s=>{for(const[x,h,a,z]of[[.86,.9,.25,0],[1.14,.62,.65,.12],[.68,.56,0,-.2]])B(torso,.2,h,.2,'#c8f0ff',s*x,2.96+h/2,z,0,0,-s*a);L(torso,.08,.5,.08,'#ffffff',s*.86,3.3,.14,0,0,-s*.25)});
   for(const[x,h]of[[-.38,.42],[-.19,.66],[0,.96],[.19,.66],[.38,.42]])B(head,.13,h,.13,'#e8f8ff',x,.84+h/2,.05);for(let k=0;k<4;k++)B(wpn,.07,.3+(k%2)*.18,.07,'#e8f8ff',0,1.9-(k%2)*.1,.42+k*.36);B(head,.3,.3,.1,'#dff6ff',0,-.06,.3);break;
  case 5:both(s=>B(torso,.64,.34,.8,'#d0a850',s*.94,2.9,0));for(const[x,y,h,a]of[[-.9,3.4,1.0,.2],[-1.18,3.34,.6,.8],[-.72,3.72,.5,-.5],[-1.0,4.0,.34,.3]])B(torso,.16,h,.16,'#ff7a6a',x,y,-.1,0,0,a);B(torso,.4,.4,.4,'#e8a0b0',.98,3.14,.1);B(torso,.16,.16,.16,'#f4f0e0',1.14,3.4,.2);
   B(head,.3,.5,.62,'#d0a850',0,1.08,0);B(head,.14,.3,.3,'#5ae0b0',0,1.46,0);for(const z of[-.42,0,.42])B(wpn,.1,.62,.1,'#5ae0b0',0,2.92,z);B(wpn,.12,.12,.98,'#d0a850',0,2.64,0);for(const[x,y]of[[-.34,2.1],[.3,1.5],[-.2,1.0]])B(torso,.2,.2,.1,'#bfe0d0',x,y,.46);break;
  case 6:B(head,2.3,.24,2.1,'#d8508a',0,.98,0);B(head,1.8,.28,1.66,'#e8689e',0,1.22,0);B(head,1.1,.28,1.02,'#f080b0',0,1.48,0);B(head,1.7,.1,1.56,'#f4e4ec',0,.84,0);for(const[x,y,z]of[[-.8,1.37,.4],[.55,1.37,.55],[.2,1.64,-.1],[-.3,1.37,-.62],[.82,1.37,-.3]])L(head,.3,.08,.3,'#fff0f8',x,y,z);
   both(s=>{B(torso,.16,.44,.16,'#f4e4ec',s*.98,3.04,0);B(torso,.62,.2,.62,'#d8508a',s*.98,3.34,0);B(torso,.12,.26,.12,'#f4e4ec',s*.66,2.98,.3);B(torso,.34,.14,.34,'#e890cc',s*.66,3.16,.3)});for(let k=0;k<3;k++)L(torso,.12,.12,.05,gl,(k-1)*.3,2.0+(k%2)*.3,.43);break;
  case 7:both(s=>{B(head,.22,.6,.3,'#171236',s*.54,.92,0,0,0,-s*.7);B(head,.16,.6,.2,'#8a60ff',s*.86,1.36,0,0,0,-s*.15);L(head,.1,.3,.1,gl,s*.84,1.74,0,0,0,s*.3);B(torso,.5,.2,.6,'#8a60ff',s*1.12,3.14,0,0,0,s*.4);L(torso,.22,.22,.22,'#d8b8ff',s*1.5,3.5,0,.6,.6,0)});
   L(torso,.42,.42,.06,'#000000',0,2.3,.43,0,0,.785);L(torso,.2,.2,.08,gl,0,2.3,.44,0,0,.785);for(let i=0;i<6;i++){const s=L(torso,.16,.4,.16,i%2?'#8a60ff':'#d8b8ff',0,2,0);spin.push({m:s,r:1.55,y:1.3+(i%3)*.5,sp:.9,ph:i*TAU/6})}break;
  case 8:B(head,1.2,.1,1.1,'#2e2416',0,.9,0);B(head,.74,.86,.68,'#43341c',0,1.38,0);B(head,.78,.16,.72,trim,0,1.06,0);L(head,.28,.28,.06,gl,0,1.42,.36,0,0,.785);
   for(const[x,y,r]of[[-.66,3.2,.62],[.72,2.66,.46],[.14,3.8,.34]]){const q=grp(torso,x,y,-.68);for(let k=0;k<4;k++)B(q,r*2.3,r*.34,.14,'#c8923a',0,0,0,0,0,k*.785);B(q,r*1.3,r*1.3,.16,'#8a6426',0,0,.02,0,0,.39);spin.push({m:q,turn:(x<0?.8:-1.3)})}
   B(torso,.66,.66,.08,'#f4ecd0',0,2.32,.43);B(torso,.06,.28,.04,'#1a1208',0,2.44,.49);B(torso,.22,.06,.04,'#1a1208',.09,2.32,.49);sh(.56,.24,.76,'#f0b84a');break;
  case 9:B(head,.6,.62,.3,'#e8dcd0',0,1.16,.06);B(head,.42,.3,.28,'#e8dcd0',0,1.6,.06);B(head,.2,.2,.26,'#e8dcd0',0,1.84,.06);B(head,.1,.7,.06,'#e8c068',0,1.36,.23);B(head,.34,.09,.06,'#e8c068',0,1.3,.24);
   both(s=>{B(torso,.24,1.9,.08,'#e8c068',s*.3,1.9,.53);B(torso,.6,.18,.7,'#e8c068',s*.98,2.94,0);for(const[x,h]of[[.82,.5],[1.06,.36],[1.24,.24]]){B(torso,.14,h,.14,'#f4ecd8',s*x,3.03+h/2,0);L(torso,.1,.18,.1,'#ffb040',s*x,3.14+h,0)}});L(torso,.2,.2,.06,gl,0,2.36,.44,0,0,.785);break;
  case 10:for(let k=0;k<5;k++)B(head,1.02+k*.14,.13,.92,k%2?'#30c0ac':'#f4d080',0,.72-k*.2,-.14);both(s=>{B(head,.26,1.0,.16,'#f4d080',s*.52,-.18,.3);for(let k=0;k<3;k++)B(head,.28,.08,.18,'#30c0ac',s*.52,.1-k*.28,.31)});B(head,.16,.34,.2,'#f4d080',0,.96,.36);L(head,.1,.1,.06,gl,0,1.08,.47);
   B(torso,1.6,.2,.96,'#f4d080',0,2.78,0);B(torso,1.3,.12,1.0,'#30c0ac',0,2.62,0);B(torso,.3,.38,.1,'#1a9a8a',0,2.24,.45);both(s=>B(torso,.34,.1,.06,'#f4d080',s*.3,2.3,.45,0,0,s*.4));for(let k=0;k<4;k++)B(torso,1.34,.08,.84,'#e8dcc0',0,1.95+k*.2-.6,0,0,0,(k%2?1:-1)*.07);break;
  case 11:B(head,1.5,.12,1.4,'#202f52',0,.9,0);B(head,.82,.4,.76,'#35507e',0,1.14,0);B(head,.54,.4,.5,'#35507e',.06,1.5,0,0,0,-.14);B(head,.28,.4,.28,'#35507e',.18,1.84,0,0,0,-.34);
   both(s=>{B(torso,.62,.26,.8,'#8ad8ff',s*.96,2.9,0);B(torso,.09,1.3,.09,'#c8d0e0',s*1.08,3.6,-.1,0,0,-s*.14);L(torso,.2,.2,.2,gl,s*1.18,4.3,-.1,.6,.6,0);B(torso,.5,.34,.5,'#aab8d0',s*.62,3.12,-.55)});B(torso,.7,.44,.5,'#c8d4e8',0,3.24,-.62);
   for(const[y,z,a]of[[2.9,.1,.6],[3.15,.25,-.6],[3.4,.1,.6]])L(wpn,.07,.36,.09,gl,0,y,z,a,0,0);break;
  case 12:{const c=grp(head,0,1.22,0);for(let i=0;i<8;i++){const a=i*TAU/8,h=i%2?.24:.5;L(c,.13,h,.13,'#ffd060',Math.sin(a)*.62,h/2,Math.cos(a)*.62,0,a,0);B(c,.5,.09,.1,'#ffd060',Math.sin(a+.39)*.6,0,Math.cos(a+.39)*.6,0,a+.39,0)}spin.push({m:c,turny:.7})}
   both(s=>{B(torso,.54,.54,.2,'#ffd060',s*1.02,3.02,0,0,0,.785);B(torso,.54,.54,.18,'#ffd060',s*1.02,3.02,0);L(torso,.18,.18,.24,'#ffffff',s*1.02,3.02,0)});for(const[x,y]of[[-.4,2.5],[.2,2.2],[.44,2.55],[-.2,1.3],[.34,.9],[-.44,.8]])L(torso,.09,.09,.05,'#ffecac',x,y,y>1.7?.43:.55);
   for(let i=0;i<4;i++){const s=L(torso,.2,.2,.2,i%2?'#ffd060':'#ffffff',0,2,0);spin.push({m:s,r:1.5,y:2.2+(i%2)*.9,sp:-.7,ph:i*TAU/4})}break}}
 /* ---------- poses ---------- */
 // tw: body turn, ln: lean, ax az: right arm, bx bz: left arm, wx wz: weapon in the hand, hy hx: head
 const P0={tw:0,ln:0,ax:-.3,az:-.14,bx:-.12,bz:.14,wx:.3,wz:.14,hy:0,hx:0};const KEYS=Object.keys(P0);
 const T=Object.assign({},P0),set=o=>{for(const k of KEYS)T[k]=o[k]??P0[k]};
 function pose(o,dt,rate,t){const u=o.userData;if(!u.cur)u.cur=Object.assign({},T);const c=u.cur,k=Math.min(1,dt*rate);for(const n of KEYS)c[n]=lerp(c[n],T[n],k);
  u.torso.rotation.set(c.ln,c.tw,0);u.body.rotation.set(c.ln*.4,c.tw*.5,0);u.armR.rotation.set(c.ax,0,c.az);u.armL.rotation.set(c.bx,0,c.bz);u.wpn.rotation.set(c.wx,0,c.wz);u.head.rotation.set(c.hx,c.hy-c.tw*.6,0);
  u.lamp.rotation.set(-c.wx-c.ax-c.ln+Math.sin(t*2.7)*.16,0,-c.wz-c.az+Math.sin(t*2.1)*.14);
  u.tatters.forEach((p,i)=>{p.rotation.x=(i<7?c.ln*.9+.05:0)+Math.sin(t*2.3+i*1.7)*(i<7?.09:.16);p.rotation.z=Math.sin(t*1.7+i)*.07});
  for(const s of u.spin){if(s.turn!=null)s.m.rotation.z=t*s.turn;else if(s.turny!=null)s.m.rotation.y=t*s.turny;else{const a=t*s.sp+s.ph;s.m.position.set(Math.cos(a)*s.r,s.y+Math.sin(t*2+s.ph)*.18,Math.sin(a)*s.r);s.m.rotation.set(a,a*1.3,0)}}}
 // the wide reap: blade out to the side, the whole body swings it across the front
 const wind=u=>{const e=ease(u/.8);set({tw:lerp(0,-1.15,e),ax:lerp(-.9,-.12,e),az:lerp(-.3,-1.5,e),wx:0,wz:lerp(.6,.02,e),bx:lerp(-.2,-.9,e),bz:.3,ln:.1*e,hy:0})};
 const swing=u=>{const e=ease(u*1.7);set({tw:lerp(-1.15,2.5,e),ax:-.55,az:-1.45,wx:.45,wz:0,bx:-.4,bz:1.1,ln:.28})};
 const raise=u=>{const e=ease(u);set({ax:lerp(-.3,-2.75,e),az:-.25,bx:lerp(-.2,-2.5,e),bz:.45,wx:lerp(.3,.2,e),wz:.1,ln:-.14*e,hx:-.2*e})};
 const slam=()=>set({ax:-.75,az:-.1,bx:-.7,bz:.3,wx:1.95,wz:.05,ln:.34,hx:.15});
 const glide=mv=>set({ax:-.75,az:-.28,wx:1.1,wz:.34,bx:-.3,bz:.28,ln:mv?.2:.05});
 let last=0,dtk=.016,lastKv=null,rose=0;
 function fig(key,zi,x,y,face,t,sc){const o=keep(key,()=>mk(zi));o.position.set(X(x),0,Z(y));o.rotation.set(0,face,0);o.scale.setScalar(sc||1);o.userData.fl.position.y=.34+Math.sin(t*2.1+x*.02)*.13;o.userData.fl.scale.set(1,1,1);return o}
 function lights(o,x,y,t,a){const u=o.userData;shade(x,y,13);halo(X(x),u.fl.position.y+3.25,Z(y)+.3,1.1,u.gl,.45*a);glow(x,y,36,u.gl,.3*a);spot(X(x),2.6,Z(y)+1,7.5,u.gl,.55*a)}
 const ghostM=new Map(),ghostly=(o,c)=>{if(o.userData.gm===c)return;o.userData.gm=c;let m=ghostM.get(c);if(!m){m=new THREE.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:.25,transparent:true,opacity:.62});ghostM.set(c,m)}o.traverse(q=>{if(q.isMesh&&!q.material.isMeshBasicMaterial){q.material=m;q.castShadow=false}})};
 /* ---------- floor shapes: flat meshes of our own, so they read on light and dark floors alike ---------- */
 const N=32,mkFlat=()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array((N+1)*2*3),3).setUsage(THREE.DynamicDrawUsage));const ix=[];for(let i=0;i<N;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}g.setIndex(ix);
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,fog:false}));m.frustumCulled=false;m.renderOrder=1;return m};
 let nf=0;
 // part of a ring round (x,y), from radius r0 to r1, a half-angle wide either way
 function sec(x,y,a,half,r0,r1,h,col,op){const m=keep('kpf'+nf++,mkFlat),p=m.geometry.attributes.position;for(let i=0;i<=N;i++){const q=a-half+i*2*half/N,c=Math.cos(q),s=Math.sin(q);p.setXYZ(i*2,X(x+c*r0),h,Z(y+s*r0));p.setXYZ(i*2+1,X(x+c*r1),h,Z(y+s*r1))}p.needsUpdate=true;m.material.color.set(col);m.material.opacity=op}
 // a straight strip from (x,y) along a, len long and hw to each side
 function strip(x,y,a,len,hw,h,col,op){const m=keep('kpf'+nf++,mkFlat),p=m.geometry.attributes.position,c=Math.cos(a),s=Math.sin(a);for(let i=0;i<=N;i++){const l=len*i/N,cx=x+c*l,cy=y+s*l;p.setXYZ(i*2,X(cx+s*hw),h,Z(cy-c*hw));p.setXYZ(i*2+1,X(cx-s*hw),h,Z(cy+c*hw))}p.needsUpdate=true;m.material.color.set(col);m.material.opacity=op}
 const RED='#ff2a20';
 function arcShape(q,u,flash,col){const full=q.half>=3,a=q.a||0,h=full?Math.PI:q.half;
  if(flash){sec(q.x,q.y,a,h,q.r0,q.r1,.14,col,.7*flash);sec(q.x,q.y,a,h,q.r1-3,q.r1,.15,'#ffffff',.9*flash);return}
  sec(q.x,q.y,a,h,q.r0,q.r1,.11,RED,.2+.08*u);sec(q.x,q.y,a,h,q.r0,q.r0+(q.r1-q.r0)*u,.12,RED,.34);
  const edge=u>.7&&Math.floor(u*24)%2?'#ffffff':'#ffd040';sec(q.x,q.y,a,h,q.r1-1.6,q.r1,.13,edge,.95);if(q.r0>0)sec(q.x,q.y,a,h,q.r0,q.r0+1.4,.13,edge,.95);
  if(!full)for(const s of[-1,1]){const b=a+s*h;strip(q.x+Math.cos(b)*q.r0,q.y+Math.sin(b)*q.r0,b,q.r1-q.r0,.8,.13,edge,.95)}}
 const circ=(q,u,flash,col)=>{Q.x=q.x;Q.y=q.y;Q.a=0;Q.half=4;Q.r0=0;Q.r1=q.r;arcShape(Q,u,flash,col)},Q={};
 const digit=(x,y,n,col)=>{const h=.2;for(let i=0;i<n;i++){const ox=(i-(n-1)/2)*7;line(pBar,X(x+ox),h,Z(y-5),X(x+ox),h,Z(y+5),.22,col,1)}};
 // a chain of links between two points, at height h
 function links(x0,y0,x1,y1,h,col,t){const d=Math.hypot(x1-x0,y1-y0),n=Math.min(34,Math.floor(d/5));for(let i=1;i<=n;i++){const u=i/n,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u,w=Math.sin(u*9+t*14)*1.2;cube(X(x+w),lerp(h,1.0,u),Z(y),i%2?.24:.16,col)}}
 const mkStep=()=>{const g=grp(null);B(g,2.5,.16,.7,'#d8d0c0',0,.1,.5);B(g,2.0,.16,.6,'#e8e2d4',0,.26,-.05);B(g,1.5,.16,.55,'#f8f4ea',0,.42,-.55);return g};
 function shapes(Rn,e,K,t){const p=Rn.p,v=e.kv,col=K.col;let steps=0;
  for(const q of e.tg){const u=clamp(1-q.w/q.w0,0,1),flash=q.hit?clamp(q.flash/.25,0,1):0;
   if(q.k==='arc'){arcShape(q,u,flash,q.ghost?'#b890ff':col);if(q.num&&!q.hit)digit(q.x+Math.cos(q.a)*40,q.y+Math.sin(q.a)*40,q.num,'#ffffff');if(q.ghost&&!q.hit)ring(q.x,q.y,14,'#c8a0ff',.9)}
   else if(q.k==='line'){const hx=q.x+Math.cos(q.a)*q.len,hy=q.y+Math.sin(q.a)*q.len;
    if(!q.hit){strip(q.x,q.y,q.a,q.len,q.hw,.11,RED,.24);strip(q.x,q.y,q.a,q.len*u,q.hw,.12,RED,.42);const edge=q.w<.32?'#ffffff':'#ffd040';for(const s of[-1,1])strip(q.x+s*Math.sin(q.a)*q.hw,q.y-s*Math.cos(q.a)*q.hw,q.a,q.len,.7,.13,edge,.9)}
    else{strip(q.x,q.y,q.a,q.len,q.hw,.12,col,.4*flash);links(q.x,q.y,hx,hy,2.2,col,t);halo(X(hx),1,Z(hy),2,col,flash)}}
   else if(q.k==='burn'){const on=q.w<=0,a=on?clamp(q.life,0,1):.5;sec(q.x,q.y,q.a,q.half,q.r0,q.r1,.115,'#ff5a10',.42*a);sec(q.x,q.y,q.a,q.half,q.r1-1.6,q.r1,.13,'#ffd040',.9*a);sec(q.x,q.y,q.a,q.half,q.r0,q.r0+1.4,.13,'#ffd040',.9*a);
    if(on)for(let i=0;i<22;i++){const b=q.a-q.half+(i+.5)*q.half*2/22,r=q.r0+4+(i*7%(q.r1-q.r0-6)),w=(t*2.2+i*.37)%1;cube(X(q.x+Math.cos(b)*r),.15+w*.9,Z(q.y+Math.sin(b)*r),.3*(1-w)+.06,i%3?'#ff8a1a':'#ffd860',a)}}
   else if(q.k==='cloud'){const a=q.w>0?.4:clamp(q.life,0,1);sec(q.x,q.y,0,Math.PI,0,q.r,.115,'#c050a0',.3*a);sec(q.x,q.y,0,Math.PI,q.r-1.4,q.r,.13,'#ff8ad0',.8*a);for(let i=0;i<9;i++){const b=i*2.4+t*.5,r=q.r*.8*((i%3)+1)/3,w=(t*.6+i*.19)%1;cube(X(q.x+Math.cos(b)*r),.3+w*1.3,Z(q.y+Math.sin(b)*r),.3*(1-w)+.08,i%2?'#ff8ad0':'#e8c0e0',a*.8)}}
   else if(q.k==='tide'){const x=q.x,top=TS,bot=13*TS-TS,g0=q.gy-q.gh/2,g1=q.gy+q.gh/2;
    if(!q.hit){for(const[a,b]of[[top,g0],[g1,bot]])strip(x,a,Math.PI/2,Math.max(0,b-a),10,.11,RED,.34);const w=19*TS-TS*2;for(const[a,b]of[[top,g0],[g1,bot]])if(b>a)strip(TS,(a+b)/2,0,w,(b-a)/2,.095,RED,.2);strip(TS,q.gy,0,w,q.gh/2,.1,'#40ff80',.2);for(const s of[g0,g1])strip(TS,s,0,w,.8,.13,'#80ffa0',.9);for(let i=0;i<6;i++){const cx=TS*2+((i*48+t*60*q.dir)%w+w)%w;for(const s of[-1,1])line(pBar,X(cx),.16,Z(q.gy+s*7),X(cx+q.dir*8),.16,Z(q.gy),.18,'#c0ffd0',.9)}}
    for(let y=top+5;y<bot;y+=11){if(y>g0-4&&y<g1+4)continue;const h=q.hit?1.15+.35*Math.sin(t*11+y*.19):.35+.12*Math.sin(t*9+y*.2);for(let k=0;k<2;k++){const bx=x-q.dir*k*7;line(pBar,X(bx),0,Z(y),X(bx),h*(1-k*.4),Z(y),.95,k?'#5a8a22':'#9ad83a',q.hit?.75:.45)}cube(X(x+q.dir*3),h+.1,Z(y+Math.sin(t*7+y)*3),.34,'#e0ffa0')}}
   else if(q.k==='toll'){const a=q.hit?flash:u;if(!q.hit){strip(TS,6.5*TS,0,17*TS,5.5*TS,.105,RED,.18+.2*u);for(const s of q.safe){sec(s.x,s.y,0,Math.PI,0,s.r,.14,'#30ff90',.6);sec(s.x,s.y,0,Math.PI,s.r-2,s.r,.15,'#ffffff',1);sec(s.x,s.y,0,Math.PI,s.r+(s.r+10)*(1-u),s.r+(s.r+10)*(1-u)+1.3,.15,'#80ffc0',.9);
       const o=keep('kpstep'+steps++,mkStep);o.position.set(X(s.x),.02,Z(s.y));o.scale.setScalar(s.r/19);line(pBar,X(s.x),0,Z(s.y),X(s.x),5,Z(s.y),.3,'#80ffb0',.3)}}
     else{strip(TS,6.5*TS,0,17*TS,5.5*TS,.14,col,.6*a);for(const s of q.safe)sec(s.x,s.y,0,Math.PI,0,s.r,.15,'#ffffff',.5*a);for(let i=0;i<3;i++)ring(q.x,q.y,(1-flash)*190+i*16,'#fff0c0',flash,.2+i*.02)}}
   else if(q.kind==='well'){const c='#b890ff';if(!q.hit){circ(q,u,0,c);for(let i=0;i<26;i++){const w=(i/26+t*.9)%1,r=(1-w)*q.r*2.1,a=i*2.4+t*2+w*4;cube(X(q.x+Math.cos(a)*r),.2+w*.5,Z(q.y+Math.sin(a)*r),.1+.2*w,i%2?c:'#ffffff')}sec(q.x,q.y,0,Math.PI,0,7,.16,'#05030c',.95);links(q.x,q.y,p.x,p.y,.3,'#8a60ff',t)}else circ(q,u,flash,c)}
   else{circ(q,u,flash,q.kind==='hands'?'#9bffb0':q.kind==='spore'?'#ff8ad0':col);const x=X(q.x),z=Z(q.y);
    if(q.kind==='hands'){const h=q.hit?1.3*flash:u*.35;for(let i=0;i<6;i++){const a=i*1.05+q.x,r=q.r*(.3+(i%2)*.4),bx=q.x+Math.cos(a)*r,by=q.y+Math.sin(a)*r,tall=h*(.7+(i%3)*.3);line(pBar,X(bx),0,Z(by),X(bx),tall,Z(by),.2,'#c8d8c0',1);for(const f of[-1,0,1])cube(X(bx+f*1.8),tall+.14,Z(by),.13,'#e8f8e0')}}
    else if(q.kind==='star'&&!q.hit){const h=(1-u)*9+.4;cube(x,h,z,.5,'#ffe890');halo(x,h,z,2,'#ffd060',.8);line(pBar,x,h,z,x,h+1.6,z,.16,'#ffd060',.6)}
    else if(q.kind==='bolt'&&!q.hit){for(let i=0;i<5;i++){const a=t*9+i*1.26;cube(X(q.x+Math.cos(a)*q.r*(1-u*.7)),.3+((t*5+i*.2)%1),Z(q.y+Math.sin(a)*q.r*(1-u*.7)),.14,'#dff6ff')}}
    else if(q.kind==='spore'&&!q.hit){line(pBar,x,0,z,x,.3+u*.8,z,.45,'#f4e4ec',1);line(pBar,x,.3+u*.8,z,x,.55+u*.9,z,1.0+u*.9,'#e8689e',.9)}
    else if(q.kind==='rise'){const h=q.hit?.1:.2+u*1.6;for(let i=0;i<8;i++){const a=i*TAU/8+t*2.6,r=q.r*(q.hit?1:1-u*.6);cube(X(q.x+Math.cos(a)*r),h*((i%3)+1)/3,Z(q.y+Math.sin(a)*r),.22,col)}if(K.v==='spores'&&!q.hit){line(pBar,x,0,z,x,.3+u*.8,z,.45,'#f4e4ec',1);line(pBar,x,.3+u*.8,z,x,.55+u*.9,z,1.0+u*.9,'#e8689e',.9)}}}}
  if(v.teth){links(e.x,e.y,p.x,p.y,2.4,'#ff3a50',t);ring(p.x,p.y,11,'#ff3a50',.9,.11,1);ring(e.x,e.y,118,'#ff3a50',.16,.1,1)}
  if(v.pull)links(e.x,e.y,p.x,p.y,2.2,col,t);
  if(v.st==='sand'){for(let i=0;i<10;i++){const a=i*2.4+t*4,r=(i%3)*4+2;cube(X(v.mx+Math.cos(a)*r),.12+(i%3===0?.45:.2)+Math.sin(t*13+i)*.1,Z(v.my+Math.sin(a)*r*.8),.5-(i%3)*.1,i%2?'#e8c070':'#a8834e')}ring(v.mx,v.my,14,'#ffe0a0',.8,.1,1);line(pBar,X(v.mx),0,Z(v.my),X(v.mx),1.1+Math.sin(t*9)*.2,Z(v.my),.3,'#f4d080',.8)}}
 /* ---------- what to show this frame ---------- */
 function fight(Rn,e,t){const v=e.kv,K=api.KEEPERS[e.zi],p=Rn.p;nf=0;
  if(v!==lastKv){lastKv=v;rose=0}shapes(Rn,e,K,t);
  e.ghosts.forEach((g,i)=>{const o=fig('kpg'+i+'_'+e.zi,e.zi,g.x,g.y,yaw(g.a),t,.92);ghostly(o,e.zi===7?'#b080ff':'#5a78ff');const q=e.tg.find(q=>q.ghost&&q.x===g.x&&q.y===g.y);if(q){if(q.hit)swing(1-q.flash/.25);else wind(1-q.w/q.w0)}else set(P0);pose(o,dtk,q&&q.hit?30:11,t+i);ring(g.x,g.y,15,'#a8c8ff',.45,.1,1);glow(g.x,g.y,26,'#8a9aff',.3)});
  if(v.st==='gone'||v.st==='sand'){rose=1;return}
  let face=yaw(e.face),rate=10,o;const arcs=e.tg.filter(q=>q.k==='arc'&&!q.ghost),pend=arcs.find(q=>!q.hit),done=arcs.find(q=>q.hit);
  if(v.st==='draw'){const u=1-v.t/v.d;if(u<.6)raise(u/.6);else glide();rate=9}
  else if(done){swing(1-done.flash/.25);face=yaw(done.a);rate=26}
  else if(pend){wind(1-pend.w/pend.w0);face=yaw(pend.a)}
  else if(v.st==='chain'||v.st==='hold'){const l=e.tg.find(q=>q.k==='line');if(l)face=yaw(v.st==='chain'?l.a-(l.off||0):e.face);set({bx:-1.55,bz:.05,ax:-.2,az:-.6,wx:.2,wz:.6,tw:-.35,ln:.12})}
  else if(v.st==='toll'){raise(.5+v.d-v.t);rate=7;const h=o=>{for(let i=0;i<2;i++){const w=(t*1.6+i*.5)%1;ring(e.x,e.y,14+w*46,K.col,(1-w)*.8,.12+i*.01,1)}};h()}
  else if(v.st==='recover'&&v.t>v.d-.35&&rose){slam();rate=24}
  else if(v.st==='idle'||v.st==='recover'){if(v.st==='idle')rose=0;glide(v.moving)}
  else set(P0);
  o=fig('kp'+e.zi,e.zi,e.x,e.y,0,t);o.userData.face=o.userData.face??face;const d=Math.atan2(Math.sin(face-o.userData.face),Math.cos(face-o.userData.face));o.userData.face+=d*Math.min(1,dtk*(pend||done?22:9));o.rotation.y=o.userData.face;
  if(v.st==='fade'){const u=clamp(1-v.t/v.d,0,1);o.userData.fl.scale.set(1-u*.7,1-u*.93,1-u*.7);o.userData.fl.position.y*=1-u;for(let i=0;i<10;i++){const a=i*TAU/10+t*5;cube(X(e.x)+Math.cos(a)*(1.4-u),u*2.6*((i%4)+1)/4,Z(e.y)+Math.sin(a)*(1.4-u),.22,K.col)}}
  else if(e.spawn<=0&&v.st==='recover'&&rose){const u=clamp((v.d-v.t)/.18,0,1);o.userData.fl.scale.set(1,.3+.7*u,1)}
  pose(o,dtk,rate,t);const a=v.st==='fade'?v.t/v.d:1;lights(o,e.x,e.y,t,a);
  if(done){const s=1-done.flash/.25;for(let i=0;i<9;i++){const q=done.a-done.half+done.half*2*clamp(s*1.6-i*.05,0,1);cube(X(e.x+Math.cos(q)*44),1.55-i*.02,Z(e.y+Math.sin(q)*44),.42-i*.04,i<3?'#ffffff':K.col)}}
  if(e.hitT>0)halo(X(e.x),2.3,Z(e.y)+.5,3.6,'#ffffff',.55);
  if(e.phase===2)glow(e.x,e.y,54,'#ff3040',.14+.06*Math.sin(t*4));
  if(e.stun>0||e.frz>0)for(let i=0;i<3;i++){const b=t*6+i*2.1;cube(X(e.x)+Math.cos(b)*.9,5.2,Z(e.y)+Math.sin(b)*.9,.18,e.frz>0?'#a8e8ff':'#ffe040')}
  if(e.mark>0)cube(X(e.x),5.3,Z(e.y),.3,'#ff3a3a')}
 // his last moment: he staggers and lights up until the kill sequence breaks him
 function falling(Rn,e,t){const L=Rn.lb,u=clamp(L.t/L.hit,0,1),K=api.KEEPERS[e.zi];const o=fig('kp'+e.zi,e.zi,e.x,e.y,o0(e),t);o.position.x+=Math.sin(L.t*80)*.12*u;o.rotation.z=Math.sin(L.t*9)*.09*u;o.scale.setScalar(1+.08*u*u);o.userData.fl.position.y=.34+u*.6;
  set({ax:-.2,az:-.9-u*.5,bx:-.2,bz:.9+u*.5,wx:.3,wz:.9,hx:-.45*u,ln:-.2*u});pose(o,dtk,8,t);lights(o,e.x,e.y,t,1+u);halo(X(e.x),2.4,Z(e.y)+.6,2+u*5,K.col,.2+.5*u);
  for(let i=0;i<9;i++){const a=i*2.39+L.t,l=1+u*u*4,h=2.3+Math.sin(i*5.7)*l*.7;line(pBar,X(e.x),2.3,Z(e.y),X(e.x)+Math.cos(a)*l,h,Z(e.y)+Math.sin(a)*l,.03+.05*u,i%2?'#ffffff':K.col,.2+.6*u)}}
 const o0=e=>yaw(e.face);
 function draw(Rn,rm,t){const k=rm.keeper;dtk=clamp(t-last,0,.05);last=t;if(!k)return;const zi=api.zone(),K=api.KEEPERS[zi];
  if(Rn.lb&&Rn.lb.e.keep){nf=0;if(!Rn.lb.burst)falling(Rn,Rn.lb.e,t);return}
  if(k.st==='fight'){const e=Rn.ents.find(e=>e.keep);if(e)fight(Rn,e,t);return}
  // waiting: the scythe rests at his side, and only his head follows you
  if(k.st==='wait'){const o=fig('kp'+zi,zi,k.x,k.y,0,t),a=Math.atan2(Rn.p.x-k.x,Math.max(8,Rn.p.y-k.y));set({hy:clamp(a,-1.25,1.25),hx:Rn.p.y<k.y?0:.12});o.userData.face=0;pose(o,dtk,4,t);lights(o,k.x,k.y,t,1);ring(k.x,k.y,22,K.col,.55+.2*Math.sin(t*3),.1,1);return}
  // paid: he nods and steps out of the world
  const b=k.bye;if(b&&b.t<1.5){const o=fig('kp'+zi,zi,k.x,k.y,0,t),u=clamp((b.t-.6)/.9,0,1);set({hx:b.t<.6?.55*Math.sin(b.t/.6*Math.PI):0,ax:-.5});pose(o,dtk,9,t);o.userData.fl.scale.set(1-u*.8,1-u*.94,1-u*.8);o.userData.fl.position.y+=u*1.6;lights(o,k.x,k.y,t,1-u);for(let i=0;i<8;i++){const a=i*.8+t*4;cube(X(k.x)+Math.cos(a)*(1.2-u),u*4*((i%4)+1)/4,Z(k.y)+Math.sin(a)*(1.2-u),.2*u+.05,K.col)}}}
 return draw}
