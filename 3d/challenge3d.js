// 4.0 special rooms in 3D: every special room gets its own set dressing, light and a moment of payoff, and here live the
// rooms that are new (weapon master duel, arena judge, statue garden, the students). Props are built once from boxes;
// everything that flickers or moves goes through game3d's shared batches.
export function makeChallenge3(C){
 const{THREE,keep,put,pools,X,Z,U,TS,TAU,ring,disk,glow,halo,cube,line,shade,boxM,tmpO,api}=C,{pCube,pStick,pBar}=pools;
 const W=19*TS,H=13*TS;
 const box=(w,h,d,c,x=0,y=0,z=0,ry=0,rz=0,rx=0)=>{const m=boxM(w,h,d,c);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);return m};
 const lit=(w,h,d,c,x,y,z,rz=0)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:c,toneMapped:false}));m.position.set(x,y,z);m.rotation.z=rz;return m};
 const group=(...list)=>{const g=new THREE.Group();g.add(...list);return g};
 const put1=(p,x,y,z,sx,sy,sz,c,a=1,ry=0)=>{tmpO.position.set(x,y,z);tmpO.rotation.set(0,ry,0);tmpO.scale.set(sx,sy,sz);put(p,c,a)};
 const at=(k,make,x,y,h=0,ry=0)=>{const o=keep(k,make);o.position.set(X(x),h,Z(y));o.rotation.set(0,ry,0);return o};
 const flame=(x,y,h,c,t,i,s=1)=>{const f=1+Math.sin(t*11+i*3)*.14;cube(X(x),h,Z(y),.26*f*s,c);cube(X(x)+Math.sin(t*7+i)*.06,h+.24*s,Z(y),.14*f*s,'#fff0c0');halo(X(x),h+.1,Z(y),1.8*f*s,c,.5)};

 /* ---------- corner props, one kind per room ---------- */
 const PROPS={
  brazier:c=>()=>group(box(.9,.16,.9,'#4a4450',0,.08,0),box(.3,1.0,.3,'#6a6478',0,.62,0),box(.9,.28,.9,'#57516a',0,1.24,0),box(.6,.12,.6,c,0,1.42,0)),
  obelisk:c=>()=>group(box(1.2,.24,1.2,'#3a3a4a',0,.12,0),box(.8,1.9,.8,'#54546a',0,1.18,0),box(.6,.3,.6,'#6a6a84',0,2.28,0),lit(.12,1.0,.84,c,0,1.25,0),lit(.84,.14,.14,c,0,1.6,0)),
  cluster:c=>()=>{const g=group(box(1.5,.2,1.5,'#3a3448',0,.1,0));for(const[x,z,h,w,r]of[[0,0,1.9,.4,.1],[.45,.2,1.1,.3,-.4],[-.42,-.18,1.3,.28,.38],[.1,-.45,.7,.24,-.15]])g.add(lit(w,h,w,c,x,.1+h/2,z,r));return g},
  crates:c=>()=>group(box(1.2,1.0,1.2,'#8a5f3a',0,.5,0,.3),box(1.26,.12,1.26,'#5a3a24',0,.5,0,.3),box(.8,.7,.8,'#a0744a',.9,.35,.5,-.4),box(.7,.1,1.0,'#6a4428',-.8,.1,.6,1.1),box(.2,.2,.2,c,.4,1.1,0),box(.16,.16,.16,c,-.3,1.08,.3)),
  bones:c=>()=>{const g=group(box(1.5,.18,1.2,'#4a4036',0,.09,0));for(const[x,y,z,s]of[[-.3,.42,.1,.55],[.35,.36,-.15,.42],[.05,.75,-.1,.38]])g.add(box(s,s*.85,s,'#e8dcc8',x,y,z,x),box(s*.2,s*.2,.06,'#1a1410',x-s*.2,y,z+s*.52,x),box(s*.2,s*.2,.06,'#1a1410',x+s*.2,y,z+s*.52,x));g.add(box(1.2,.14,.14,'#d8ccb4',.2,.24,.5,.6),box(.14,.9,.14,'#c8bca4',-.62,.55,-.3,0,.4),lit(.14,.22,.14,c,.55,.55,.25),box(.2,.3,.2,'#f4ecd8',.55,.3,.25));return g},
  lamp:c=>()=>group(box(.34,2.4,.34,'#6a4630',0,1.2,0),box(1.1,.2,.26,'#6a4630',.4,2.3,0),box(.42,.1,.42,'#35343a',.8,2.12,0),lit(.3,.4,.3,c,.8,1.86,0),box(.42,.1,.42,'#35343a',.8,1.62,0),box(.9,.24,.9,'#4a3a2c',0,.12,0)),
  banner:c=>()=>group(box(.24,3.0,.24,'#8a6a44',0,1.5,0),box(1.5,.16,.16,'#c89a48',0,2.9,0),box(1.2,1.7,.1,c,0,1.95,.02),box(.6,.3,.1,c,-.3,.95,.02),box(.6,.3,.1,c,.3,.95,.02),box(.46,.46,.06,'#f4e8c8',0,2.05,.09,0,.785),box(.8,.16,.8,'#4a4450',0,.08,0)),
  candles:c=>()=>{const g=group(box(1.3,.14,1.3,'#4a4458',0,.07,0),box(.2,1.3,.2,'#c89a48',0,.75,0),box(1.2,.12,.14,'#c89a48',0,1.35,0));for(const[x,h]of[[-.55,1.55],[0,1.75],[.55,1.55]])g.add(box(.18,.36,.18,'#f0e8cc',x,h-.1,0),lit(.12,.18,.12,c,x,h+.18,0));return g},
  stele:c=>()=>group(box(1.4,.2,.9,'#4a4a52',0,.1,0),box(1.0,1.9,.4,'#77747f',0,1.15,0),box(.7,.2,.42,'#8a8792',0,2.18,0),lit(.56,.1,.06,c,0,1.6,.22),lit(.1,.56,.06,c,-.18,1.1,.22),lit(.34,.1,.06,c,.1,.75,.22)),
  hedge:c=>()=>{const g=group(box(2.2,.7,.9,'#3f6a34',0,.35,0),box(.9,.7,2.2,'#386030',-.65,.35,.65),box(1.0,.55,.7,'#4a7a3c',.2,.95,0),box(.7,.4,.8,'#4a7a3c',-.65,.9,.8));for(const[x,y,z]of[[.7,.75,.3],[-.2,1.26,.1],[-.65,1.14,1.3],[.1,.55,.5],[-.3,.75,1.2]])g.add(lit(.14,.14,.14,c,x,y,z));return g}};
 // theme: corner prop, its colour, floor tint, and a light over the corners
 const TH={prisoner:['brazier','#ffc040','#8a6a20'],circle:['obelisk','#5fe0f4','#1a6a78'],crystal:['cluster','#c88aff','#4a1a78'],ambush:['crates','#ff7a4a','#6a2a10'],skull:['bones','#7af4ff','#2a3a4a'],runes:['obelisk','#ffb347','#6a4010'],
  cart:['lamp','#ffc860','#5a3a18'],stealth:['banner','#6a5ab8','#201848'],idol:['brazier','#ff6ad0','#5a1048'],mirrors:['candles','#ffe27a','#5a4a10'],plates:['stele','#8fe0ff','#104a5a'],statues:['lamp','#d8c8ff','#3a2868'],blocks:['crates','#8ef0a0','#105a28'],
  duel:['banner','#ffd27a','#5a2018'],judge:['banner','#c23040','#5a3a08'],garden:['hedge','#ffb0d0','#1a3a12'],disc:['banner','#ff7a9a','#4a1828']};
 const CORNERS=[[1.75,1.7],[17.25,1.7],[1.75,11.2],[17.25,11.2]];
 function dress(Rn,g,t){const th=TH[g.k];if(!th)return;const room=Rn.room,done=g.done||g.re;let[prop,col,floor]=th;if(g.col&&(g.k==='duel'||g.k==='disc'))col=g.col;
  const mk=PROPS[prop](col);
  CORNERS.forEach(([tx,ty],i)=>{if(room.tiles[Math.floor(ty)*19+Math.floor(tx)]>1)return;const x=tx*TS,y=ty*TS,o=at('cp_'+prop+col+i,mk,x,y,0,i%2?-.35:.35);o.scale.setScalar(.92);shade(x,y,11);
   const low=done?.45:1;glow(x,y,34,col,.3*low);
   if(prop==='brazier'&&!done)flame(x,y,1.75,col,t,i,1.2);else if(prop==='candles')for(const[dx,h]of[[-.55,1.8],[0,2.0],[.55,1.8]])halo(X(x)+dx,h,Z(y),.8+.1*Math.sin(t*9+i+dx*5),col,.5*low);else if(prop==='lamp')halo(X(x)+(i%2?-.75:.75),1.72,Z(y),2.4,'#ffc860',.45*low);
   else if(prop==='cluster'||prop==='obelisk'||prop==='bones')halo(X(x),prop==='bones'?.7:1.6,Z(y),2.2+.3*Math.sin(t*2+i),col,.3*low)});
  // a tinted medallion in the middle of the floor and slow motes in the room's colour
  if(!/^(cart|blocks|statues|circle|duel|judge|idol|mirrors|plates|stealth)$/.test(g.k)){disk(W/2,H/2,62,floor,done?.12:.24,.045);ring(W/2,H/2,62,col,done?.08:.18,.05,1);ring(W/2,H/2,70,col,.08,.05,1)}
  for(let i=0;i<14;i++){const q=(t*(.05+(i%3)*.018)+i*.137)%1,x=22+(i*97%260),y=22+(i*53%164);cube(X(x+Math.sin(t*.7+i)*6),.3+q*3,Z(y),.09*Math.sin(q*Math.PI)+.015,col)}
  extras(Rn,g,t,col);payoff(Rn,g,t,col)}
 // the moment a room is won: a column of light, a fountain of gold and two rings running out
 function payoff(Rn,g,t,col){if(g.doneAt==null)return;const u=(Rn.time-g.doneAt)/2.2;if(u<0||u>=1)return;const x=g.x,y=g.y,a=1-u;
  put1(pBar,X(x),4,Z(y),1.4*a+.2,8,1.4*a+.2,'#ffe890',.3*a);put1(pBar,X(x),4,Z(y),3.2*a,8,3.2*a,col,.09*a);
  ring(x,y,12+u*110,col,a,.12);ring(x,y,6+u*70,'#ffd860',a,.14);glow(x,y,50+u*40,'#ffc040',.55*a);
  for(let i=0;i<34;i++){const an=i*2.39,v=.5+(i%5)*.14,r=u*v*58,h=Math.max(.12,Math.sin(Math.min(1,u*(1.3+(i%3)*.2))*Math.PI)*(2.2+(i%4)*.7));
   put1(pCube,X(x+Math.cos(an)*r),h,Z(y+Math.sin(an)*r*.75),.22,.22,.07,i%7?'#ffd840':'#ffffff',1,t*6+i)}
  for(let i=0;i<(g.gems>0?g.gems:0);i++){const h=2.6+u*1.6,gx=X(x)+(i-(g.gems-1)/2)*1.1;cube(gx,h,Z(y),.45*a+.1,'#7af4ff');halo(gx,h,Z(y),1.8*a,'#40c8ff',.6*a)}}

 /* ---------- what the variations add to older rooms ---------- */
 const mkStone=()=>group(box(1.3,.24,1.3,'#3a3448',0,.12,0),box(.6,1.3,.6,'#5a6a8a',0,.85,0,.6),lit(.34,.7,.34,'#8ad0ff',0,1.75,0));
 function extras(Rn,g,t,col){const R=Rn;
  if(g.k==='circle'&&!g.done&&!g.re){const q=g.sp;if(q){const h=.6+Math.sin(t*8)*.18;cube(X(q.x),h,Z(q.y),.38,'#c8fcff');halo(X(q.x),h,Z(q.y),2.2,'#6ff4ff',.7);ring(q.x,q.y,9,'#c8fcff',.9,.1);put1(pBar,X(q.x),2,Z(q.y),.14,4,.14,'#6ff4ff',.35)}
    if(g.jt>0){const u=1-g.jt/1.3;ring(g.nx,g.ny,api.CIRC_R,'#c8fcff',.5+.4*Math.sin(t*20),.12);ring(g.nx,g.ny,api.CIRC_R*u,'#c8fcff',.8,.12);for(let i=1;i<9;i++)cube(X(g.x+(g.nx-g.x)*i/9),.25,Z(g.y+(g.ny-g.y)*i/9),.16,'#c8fcff')}}
  else if(g.k==='crystal'&&!g.done)R.ents.filter(e=>e.stone).forEach((e,i)=>{const o=at('cstone'+i,mkStone,e.x,e.y);o.scale.setScalar(e.hitT>0?1.15:1);shade(e.x,e.y,9);halo(X(e.x),1.75,Z(e.y),e.hitT>0?3:1.8,'#8ad0ff',.6);line(pStick,X(e.x),1.75,Z(e.y),X(g.x),1.9,Z(g.y),.1+.05*Math.sin(t*9+i),'#8ad0ff',.9);ring(g.x,g.y,16,'#8ad0ff',.7,.14)})
  else if(g.k==='prisoner'&&g.var===1&&!g.key&&!g.done){const c=R.ents.find(e=>e.keyG&&!e.dead);if(c){const h=c.r*2*U+2.2+Math.sin(t*4)*.12,x=X(c.x),z=Z(c.y);line(pStick,x-.1,h,z,x+.65,h,z,.13,'#ffd860');for(let i=0;i<6;i++){const a=i*TAU/6;cube(x-.36+Math.cos(a)*.26,h+Math.sin(a)*.26,z,.15,'#ffe890')}cube(x+.6,h-.2,z,.16,'#ffd860');halo(x,h,z,2,'#ffc040',.6);ring(c.x,c.y,c.r*2,'#ffd860',.8,.1)}}}

 /* ---------- the duel ---------- */
 const mkRack=()=>group(box(2.6,.16,.7,'#5a3a24',0,.08,0),box(.18,1.5,.18,'#6a4630',-1.2,.83,0),box(.18,1.5,.18,'#6a4630',1.2,.83,0),box(2.6,.14,.14,'#8f563b',0,1.45,0),
  box(.12,2.1,.12,'#8a6a44',-.8,1.15,.18,0,.08),box(.3,.5,.1,'#dfe8f4',-.72,2.3,.18),box(.12,1.6,.12,'#c8ccd8',-.2,1.1,.18,0,-.06),box(.55,.12,.14,'#c89a48',-.16,.5,.18),box(.12,1.9,.12,'#8a6a44',.35,1.05,.18),box(.7,.5,.12,'#9aa4b4',.55,1.85,.18),box(.12,1.7,.12,'#8a6a44',.95,1.0,.18,0,.1),box(.4,.4,.4,'#77747f',.87,1.95,.18));
 const mkLantern=c=>()=>group(box(.7,.14,.7,'#35343a',0,.07,0),box(.16,2.2,.16,'#4a3020',0,1.1,0),box(.66,.1,.66,'#35343a',0,2.22,0),lit(.5,.6,.5,c,0,2.58,0),box(.66,.1,.66,'#35343a',0,2.94,0));
 function duel(Rn,g,t){dress(Rn,g,t);const c=g.col||'#ffd27a',cx=W/2,cy=H/2,over=g.done||g.re,r=g.var===1?g.rope||92:84;
  disk(cx,cy,r,'#3a1a10',.3,.055);ring(cx,cy,r,c,over?.12:.32,.09,1);ring(cx,cy,r-5,c,over?.08:.18,.08,1);ring(cx,cy,26,c,.2,.08,1);for(const s of[-1,1])line(pStick,X(cx+s*30),.08,Z(cy-12),X(cx+s*30),.08,Z(cy+12),.16,c,.7);
  if(g.var===1&&!over)for(let i=0;i<18;i++){const a=i*TAU/18,b=(i+1)*TAU/18,p=[X(cx+Math.cos(a)*r),Z(cy+Math.sin(a)*r/1.15)],q=[X(cx+Math.cos(b)*r),Z(cy+Math.sin(b)*r/1.15)];put1(pStick,p[0],.45,p[1],.18,.9,.18,'#6a4630');line(pStick,p[0],.8,p[1],q[0],.8,q[1],.09,'#e8c888')}
  for(const[i,s]of[-1,1].entries()){const x=cx+s*108,y=cy-30;at('dlant'+i+c,mkLantern(c),x,y);shade(x,y,7);halo(X(x),2.6,Z(y),2.6+.2*Math.sin(t*3+i),c,over?.25:.55);glow(x,y,40,c,.3);
   at('drack'+i,mkRack,cx+s*66,TS*1.7);shade(cx+s*66,TS*1.7,14)}
  if(g.ph==='bow'){const u=1-g.bt/1.2;ring(cx,cy,r*u,'#ffffff',.6*(1-u)+.2,.1)}
  if(g.ph==='fight'){const e=g.ent;ring(e.x,e.y,e.r*2,c,.7,.1);glow(e.x,e.y,e.r*3,c,.18)}}

 /* ---------- the students ---------- */
 function disc(Rn,g,t){dress(Rn,g,t);for(let i=0;i<24;i++){const a=i*TAU/24;line(pStick,X(W/2+Math.cos(a)*58),.07,Z(H/2+Math.sin(a)*44),X(W/2+Math.cos(a+.16)*58),.07,Z(H/2+Math.sin(a+.16)*44),.11,'#f4f0e0',.8)}
  if(!g.done&&g.who)for(const e of g.who)if(!e.dead&&e.hp>0){ring(e.x,e.y,e.r*1.7,g.col,.75,.1)}}

 /* ---------- the arena judge: stands full of people, a judge and a score card ---------- */
 const SKIN=['#d9a066','#e8b890','#8a5f3a','#c8926a'],SHIRT=['#c23040','#40a8c8','#e8b04a','#6abe30','#a26cff','#e86a2a','#8a8a9a'];
 const mkStands=(n,rows)=>()=>{const g=new THREE.Group(),w=n*1.45;for(let r=0;r<rows;r++)g.add(box(w,.5+r*.7,1.0,r%2?'#5a4636':'#6a5240',0,(.5+r*.7)/2,-r*1.0));
  for(let k=0;k<3;k++){const q=new THREE.Group();for(let r=0;r<rows;r++)for(let i=0;i<n;i++){if((i+r)%3!==k)continue;const x=-w/2+.7+i*1.45+((r%2)*.3),y=.5+r*.7,z=-r*1.0,s=SHIRT[(i*5+r*3)%7],f=SKIN[(i*3+r)%4];q.add(box(.8,.7,.5,s,x,y+.35,z),box(.56,.52,.5,f,x,y+.97,z),box(.6,.2,.56,SHIRT[(i+r*2+3)%7],x,y+1.3,z))}g.add(q);g.userData['g'+k]=q}
  g.add(box(w,.2,.2,'#c89a48',0,.9,.6));return g};
 const mkDesk=()=>group(box(3.4,1.0,1.1,'#6a4024',0,.5,0),box(3.6,.16,1.3,'#8a5a30',0,1.08,0),box(3.4,.5,.06,'#c23040',0,.6,.58),box(.9,1.0,.6,'#1c1826',0,1.6,-.7),box(.7,.66,.62,'#e0b088',0,2.42,-.7),box(.9,.5,.8,'#f0ece0',0,2.9,-.75),box(.14,.1,.05,'#1a1410',-.16,2.46,-.38),box(.14,.1,.05,'#1a1410',.16,2.46,-.38),box(.16,.7,.16,'#e0b088',.75,1.7,-.45,0,-.5));
 const mkCard=()=>group(box(.16,1.1,.16,'#8a6a44',0,.55,0),box(2.0,1.5,.14,'#f4f0e0',0,1.8,0),box(2.16,.14,.18,'#c23040',0,2.6,0),box(2.16,.14,.18,'#c23040',0,1.0,0));
 const mkFlower=()=>group(box(.14,.5,.14,'#3f6a34',0,.25,0),lit(.5,.2,.5,'#ff8ad0',0,.55,0),lit(.2,.24,.2,'#fbf236',0,.6,0));
 function judge(Rn,g,t){dress(Rn,g,t);const cheer=g.pop&&Rn.time-g.pop.t<.8&&g.pop.v>0||g.done,cx=W/2;
  const crowd=(k,n,rows,x,y,ry)=>{const o=at(k,mkStands(n,rows),x,y,0,ry);for(let j=0;j<3;j++){const q=o.userData['g'+j];q.position.y=Math.max(0,Math.sin(t*(cheer?13:2.4)+j*2.1))*(cheer?.5:.09)}};
  // they sit up on the walls, either side of every door
  for(const s of[-1,1]){crowd('standN'+s,6,2,cx+s*80,TS*1.02,0);crowd('standW'+s,3,2,TS*1.02,H/2+s*52,Math.PI/2);crowd('standE'+s,3,2,W-TS*1.02,H/2+s*52,-Math.PI/2)}
  for(let i=0;i<8;i++){const x=20+i*38;halo(X(x),2.8,Z(TS*.5),1.4,i%2?'#ffd860':'#ff9a6a',.35+.15*Math.sin(t*5+i));if(cheer)cube(X(x+Math.sin(t*3+i*2)*14),2.5+((t*1.4+i*.3)%1)*2,Z(8+i%3*5),.14,SHIRT[i%7])}
  at('jdesk',mkDesk,cx,TS*2.3);shade(cx,TS*2.3,20);at('jcard',mkCard,cx+38,TS*2.2);const good=g.score>=7;ring(cx,H/2,80,good?'#ffd860':'#c23040',.16+(cheer?.3:0),.06);glow(cx,TS*2.4,60,'#ffc860',.25);
  for(let i=0;i<10;i++){const u=i<g.score;cube(X(cx-54+i*12),.16,Z(TS*3.7),u?.34:.18,u?'#ffd860':'#5a4a3a')}
  g.thr&&g.thr.forEach((q,i)=>{if(q.bad){const h=.3+q.t*6;cube(X(q.x),h,Z(q.y),.55,'#8a9a3a');cube(X(q.x),h+.3,Z(q.y),.2,'#d04a3a');disk(q.x,q.y,13,'#d04a3a',.3+.2*Math.sin(t*18),.09);ring(q.x,q.y,13,'#ff5a3a',.9,.11)}else{at('jfl'+i,mkFlower,q.x,q.y,0,t);ring(q.x,q.y,8,'#ff8ad0',.8,.1);halo(X(q.x),.6,Z(q.y),1.4,'#ff8ad0',.5)}})}

 /* ---------- the statue garden ---------- */
 const STONE='#b4b0c0',DARK='#8a8696',PALE='#d8d4e4';
 const mkStatue=k=>()=>{const g=new THREE.Group(),b=new THREE.Group(),big=k==='brute',s=big?1.22:k==='runner'?.88:1;g.add(b);
  for(const x of[-.22,.22])b.add(box(.3,.66,.34,DARK,x,.33,0));b.add(box(.86,.8,.54,STONE,0,1.06,0),box(.94,.14,.6,DARK,0,.72,0),box(.62,.56,.54,PALE,0,1.76,0),box(.2,.6,.24,STONE,-.54,1.1,0,0,.12),box(.2,.6,.24,STONE,.54,1.1,0,0,-.12));
  const eyes=new THREE.Group();eyes.add(lit(.12,.09,.05,'#ff5a3a',-.14,1.8,.29),lit(.12,.09,.05,'#ff5a3a',.14,1.8,.29));b.add(eyes);
  if(k==='knight')b.add(box(.9,1.15,.14,DARK,-.3,1.05,.5),box(.2,.75,.06,PALE,-.3,1.05,.59),box(.7,.18,.62,DARK,0,2.12,0),box(.14,1.5,.1,PALE,.62,1.5,.2),box(.42,.12,.14,DARK,.62,.95,.2));
  else if(k==='spear')b.add(box(.12,2.9,.12,DARK,.66,1.45,.15),box(.26,.45,.1,PALE,.66,3.05,.15),box(.14,.5,.6,DARK,0,2.2,0));
  else if(k==='bow')b.add(box(.1,1.7,.1,DARK,.7,1.2,.3),box(.1,.1,.34,DARK,.7,2.02,.16),box(.1,.1,.34,DARK,.7,.38,.16),box(.34,.8,.3,DARK,-.3,1.4,-.42,0,.3),box(.7,.26,.64,DARK,0,2.1,-.04));
  else if(k==='brute')b.add(box(.34,.34,.34,PALE,-.62,1.5,0),box(.34,.34,.34,PALE,.62,1.5,0),box(.16,1.6,.16,DARK,.72,1.2,.25,0,-.35),box(.7,.6,.6,DARK,1.0,1.95,.25,0,-.35),box(.12,.4,.12,PALE,-.24,2.2,0,0,.3),box(.12,.4,.12,PALE,.24,2.2,0,0,-.3));
  else if(k==='runner')b.add(box(.12,.7,.12,PALE,-.6,.9,.3,0,0,1.2),box(.12,.7,.12,PALE,.6,.9,.3,0,0,1.2),box(.16,.16,.9,DARK,0,2.12,-.2));
  else if(k==='sage')b.add(box(1.0,.9,.62,DARK,0,.45,0),box(.9,.12,.9,DARK,0,2.1,0),box(.56,.3,.56,STONE,0,2.3,0),box(.28,.34,.28,PALE,0,2.6,0),box(.12,2.3,.12,DARK,.66,1.15,.15),lit(.3,.3,.3,'#b890ff',.66,2.45,.15));
  else b.add(box(1.0,.7,.8,'#a8845a',0,.9,.6),box(1.1,.12,.9,PALE,0,1.3,.6),box(1.1,.12,.9,PALE,0,.52,.6),box(.1,.6,.1,DARK,-.4,1.65,.55,0,.5),box(.1,.6,.1,DARK,.4,1.65,.55,0,-.5));
  b.scale.setScalar(s);g.userData={b,eyes};return g};
 const mkPlinth=()=>group(box(1.9,.2,1.9,'#57516a',0,.1,0),box(1.55,.12,1.55,'#6a6478',0,.26,0));
 const mkRubble=()=>group(box(.6,.4,.5,STONE,-.35,.52,0,.5,.3),box(.45,.3,.45,DARK,.4,.45,.3,.9),box(.4,.35,.4,PALE,.1,.5,-.35,.3,.2),box(.24,.2,.3,STONE,-.5,.4,.45,1.2));
 function garden(Rn,g,t){dress(Rn,g,t);if(!g.st)return;
  // moss, a path and flower beds
  for(let i=0;i<22;i++){const x=20+(i*83%268),y=20+(i*47%170);disk(x,y,6+(i%3)*2,'#1c4a14',.22,.042);if(i%3===0)cube(X(x),.12,Z(y),.17,['#ff8ad0','#fbf236','#ffffff'][i%9/3|0])}
  g.st.forEach((s,i)=>{const e=s.e,k=s.k;at('gpl'+i,mkPlinth,s.hx??(s.hx=s.x),s.hy??(s.hy=s.y));
   if(s.up===3){at('grub'+i,mkRubble,s.x,s.y);return}
   const o=keep('gst'+i+k,mkStatue(k)),u=o.userData,up=s.up===2&&e;let x=up?e.x:s.x,y=up?e.y:s.y,h=up?0:.3,face=up?e.face:Math.PI/2;
   if(s.up===1){x+=Math.sin(t*60)*.8;h=.3*Math.max(0,s.t/.8)}o.position.set(X(x),h,Z(y));o.rotation.set(0,Math.PI/2-face,0);shade(x,y,9);
   u.eyes.visible=!!(up||s.up===1);const fl=up&&e.hitT>0;o.scale.setScalar(fl?1.12:1);if(fl)halo(X(x),1.3,Z(y),2.6,'#ffffff',.55);
   if(up){const walk=e.walk>0&&!e.st;u.b.position.y=walk?Math.abs(Math.sin(t*9+i))*.14:0;u.b.rotation.z=walk?Math.sin(t*9+i)*.05:0;u.b.rotation.x=e.st===1?-.22:e.atk>.4?.3:0;if(e.fur){ring(x,y,13,'#ff5a3a',.8+.2*Math.sin(t*8),.1);halo(X(x),1.6,Z(y),2.4,'#ff3a2a',.4)}else ring(x,y,11,PALE,.4,.09,1);
     if(k==='knight'&&!e.dead)for(let j=-3;j<=3;j++){const a=e.face+j*.3;cube(X(x+Math.cos(a)*13),.5,Z(y+Math.sin(a)*13),.2,'#e0ecff')}}
   else{u.b.position.y=0;u.b.rotation.set(0,0,0);if(Math.hypot(Rn.p.x-s.x,Rn.p.y-s.y)<52&&!g.done){ring(s.x,s.y,30,'#d8e0b0',.35+.2*Math.sin(t*5),.07,1)}}
   if(k==='drum'&&s.up<3){const q=(t*1.6)%1;ring(x,y,10+q*34,'#d9a066',.7*(1-q),.11);halo(X(x),1.2,Z(y),1.6,'#ffb060',.35)}});
  // red arrows: break this end first
  for(const[a,b]of g.arrows){const A=g.st[a],B=g.st[b];if(A.up===3||B.up===3)continue;const an=Math.atan2(B.y-A.y,B.x-A.x),d=Math.hypot(B.x-A.x,B.y-A.y),x1=A.x+Math.cos(an)*13,y1=A.y+Math.sin(an)*13,x2=B.x-Math.cos(an)*15,y2=B.y-Math.sin(an)*15;
   line(pStick,X(x1),.12,Z(y1),X(x2),.12,Z(y2),.2,'#ff4a3a',.9);for(const s of[-1,1])line(pStick,X(x2),.12,Z(y2),X(x2-Math.cos(an+s*.55)*10),.12,Z(y2-Math.sin(an+s*.55)*10),.24,'#ff4a3a');
   const q=(t*.8)%1;cube(X(x1+(x2-x1)*q),.3,Z(y1+(y2-y1)*q),.22,'#ffb0a0')}
  if(g.twin){const[a,b]=g.twin.map(i=>g.st[i]);if(a.up<2&&b.up<2)for(let i=1;i<12;i++)cube(X(a.x+(b.x-a.x)*i/12),.2,Z(a.y+(b.y-a.y)*i/12),.12,'#b890ff')}}

 /* ---------- masters and students: something of their own on the head ---------- */
 const gear=new THREE.BoxGeometry(1,1,1),round=new THREE.CylinderGeometry(.5,.5,1,12),mats={},mat=c=>mats[c]||(mats[c]=new THREE.MeshLambertMaterial({color:c}));
 const LOOK={fenn:[['#c8c4d0',0,1.14,-.06,.62,.74,.62],['#ffb030',0,.62,.02,1.2,.14,1.16]],pell:[['#e8d088',0,.95,0,1.3,.1,1.3],['#c8a858',0,1.2,-.02,.76,.56,.76],['#f0f0f4',0,-.06,.43,.44,.38,.14]],
  joan:[['#3f8a2a',0,.9,0,1.25,.1,1.25],['#80e030',-.4,1.0,.3,.24,.24,.24],['#80e030',.45,.98,-.2,.2,.3,.2],['#ff8ad0',.1,1.04,.45,.2,.2,.2]],ortensia:[['#ffd020',0,.8,0,.3,.3,1.1],['#f4f0f0',0,1.2,-.2,.16,.7,.5]],
  brun:[['#ffd860',0,1.72,0,1.04,.08,1.04],['#fff4c0',0,1.73,0,1.01,.09,1.01]],grudd:[['#d8501a',0,-.14,.42,.52,.38,.2],['#d8501a',0,.13,.52,.74,.12,.14]],
  sunniva:[['#fbd84a',-.56,0,.3,.18,.62,.18],['#fbd84a',.56,0,.3,.18,.62,.18],['#70a0ff',0,.8,0,1.1,.14,1.1]],sly:[['#201420',0,.36,.54,1.1,.24,.1],['#ff40a8',-.2,.36,.6,.14,.08,.04],['#ff40a8',.2,.36,.6,.14,.08,.04]],
  hatch:[['#c23040',0,.66,0,1.1,.2,1.08],['#c23040',.3,.6,-.68,.2,.5,.12]],wenna:[['#2f6a3a',0,.86,0,1.15,.22,1.15],['#ffd050',.55,1.2,-.1,.1,.7,.24]],
  quill:[['#f0f0f4',0,-.04,.43,.38,.36,.12],['#35343a',-.24,.4,.58,.3,.24,.06],['#35343a',.24,.4,.58,.3,.24,.06],['#35343a',0,.42,.58,.2,.05,.06]],mort:[['#8a6a3a',0,.98,0,1.35,.1,1.35],['#6a4a28',0,1.24,-.1,.92,.5,.98],['#30e870',0,.9,.5,.9,.1,.04]]};
 function dressMaster(v,e){if(!v.root)return;let head=null;v.root.traverse(o=>{if(o.name==='head'&&!o.isMesh)head=o});if(!head)return;
  const M=api.MASTERS[e.master],list=e.disc?[[M.col,0,.62,.02,1.2,.14,1.16],[M.col,.3,.5,-.66,.14,.4,.1]]:LOOK[e.master]||[];
  for(const[c,x,y,z,w,h,d]of list){const m=new THREE.Mesh(h<.25&&w>1&&d>1?round:gear,mat(c));m.position.set(x,y,z);m.scale.set(w,h,d);m.userData.fx=1;m.frustumCulled=false;head.add(m)}}
 // the bow before a duel and the knee after it
 function pose(v,e,g,t){const bow=g&&g.k==='duel'&&g.ph==='bow'?Math.sin(Math.PI*Math.min(1,(1.2-g.bt)/1.2))*.55:0,kneel=!!e.kneel;
  v.g.rotation.order='YXZ';v.g.rotation.x=kneel?.42:bow;v.g.scale.set(v.sz,v.sz*(kneel?.72:1),v.sz);if(e.roll>0)v.g.rotation.x=.7}

 return{dress,dressMaster,pose,GOAL:{duel,judge,garden,disc}}}
