// The Endless Tower in 3D: its five guardians, every warning it puts on the floor, the trap floors and the looks it hands out.
// Figures are built once from boxes (keep() joins the still ones into one mesh per moving part) and then only posed.
export function makeTower3(C){
 const{THREE,keep,X,Z,U,TS,TAU,ring,disk,glow,halo,cube,line,shade,spot,boxM,api,pBar,sink,goalDraw}=C;
 const T=api.TW,RW=19,RH=13,PW=RW*TS,PH=RH*TS,RED='#ff2a20';
 const clamp=(v,a,b)=>v<a?a:v>b?b:v,yaw=a=>Math.PI/2-a;
 const lit=(w,h,d,c)=>new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:c,toneMapped:false}));
 const add=(to,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{m.position.set(x,y,z);m.rotation.set(rx,ry,rz);to.add(m);return m};
 const B=(to,w,h,d,c,x,y,z,rx,ry,rz)=>add(to,boxM(w,h,d,c),x,y,z,rx,ry,rz),L=(to,w,h,d,c,x,y,z,rx,ry,rz)=>add(to,lit(w,h,d,c),x,y,z,rx,ry,rz);
 const grp=(to,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);if(to)to.add(g);return g};
 const both=f=>{f(-1);f(1)};
 /* ---------- the guardians ---------- */
 const MAKE={
  door(o){const blue='#2c4a8a',dk='#1c2f5c',gold='#e8b04a',skin='#d9a066';
   both(s=>{const leg=s<0?o.legR:o.legL;B(leg,.5,.75,.55,dk,0,-.38,0);B(leg,.58,.24,.8,'#17141c',0,-.82,.1)});
   B(o.body,1.7,1.4,1.0,blue,0,1.75,0);B(o.body,1.8,.3,1.08,dk,0,1.1,0);B(o.body,.14,1.3,.05,gold,0,1.75,.52);both(s=>{for(let i=0;i<3;i++)L(o.body,.14,.14,.05,'#ffd860',s*.36,2.2-i*.38,.52);B(o.body,.55,.18,.8,gold,s*.82,2.48,0);for(let i=0;i<4;i++)B(o.body,.08,.24,.08,gold,s*(.68+i*.1),2.3,.38)});
   B(o.head,.92,.8,.82,skin,0,.4,0);L(o.head,.14,.12,.05,'#1a1208',-.2,.52,.43);L(o.head,.14,.12,.05,'#1a1208',.2,.52,.43);B(o.head,.2,.2,.18,'#c88a52',0,.36,.46);B(o.head,.62,.16,.12,'#4a3426',0,.2,.45);both(s=>B(o.head,.16,.14,.1,'#4a3426',s*.36,.26,.45));
   B(o.head,1.06,.3,.96,blue,0,.94,0);B(o.head,1.1,.14,1.0,gold,0,.8,0);B(o.head,.8,.08,.4,'#17141c',0,.78,.66);B(o.head,.24,.2,.06,gold,0,.98,.5);
   both(s=>{const arm=s<0?o.armR:o.armL;B(arm,.42,1.0,.46,blue,0,-.45,0);B(arm,.46,.16,.5,gold,0,-.92,0);B(arm,.34,.3,.34,'#f4ecd8',0,-1.14,0)});
   B(o.armR,.12,1.7,.12,gold,0,-1.0,.32);B(o.armR,.3,.22,.3,gold,0,-.1,.32);B(o.armR,.34,.12,.34,dk,0,-1.86,.32);for(let i=0;i<4;i++)B(o.armR,.16,.14,.34,'#b0203a',0,-.3-i*.07,.55+i*.24)},
  clock(o){const pur='#76428a',dk='#4a2858',skin='#e0b890',grey='#b8b0c0';
   B(o.body,1.5,.5,1.15,dk,0,.3,0);B(o.body,1.25,.55,.95,pur,0,.8,0);B(o.body,.98,.5,.78,pur,0,1.3,0);B(o.body,.9,.95,.66,'#8a5aa8',0,1.98,0);B(o.body,.16,.9,.05,'#f4ecd8',0,1.98,.35);B(o.body,.5,.2,.5,'#f4ecd8',0,2.48,.08);L(o.body,.14,.14,.05,'#ffd860',0,2.42,.36);
   B(o.head,.72,.74,.66,skin,0,.38,0);B(o.head,.82,.3,.76,grey,0,.82,-.02);B(o.head,.8,.6,.2,grey,0,.5,-.36);B(o.head,.46,.4,.46,grey,0,1.14,-.14);L(o.head,.06,.56,.06,'#e8b04a',0,1.2,-.14,0,0,1.1);
   both(s=>{B(o.head,.3,.24,.06,'#2a2028',s*.18,.46,.35);L(o.head,.22,.16,.05,'#cbefff',s*.18,.46,.37);L(o.head,.08,.07,.03,'#1a1208',s*.18,.46,.4)});B(o.head,.12,.04,.05,'#2a2028',0,.48,.36);B(o.head,.3,.06,.05,'#8a3a4a',0,.14,.34);
   both(s=>{const arm=s<0?o.armR:o.armL;B(arm,.3,.95,.34,'#8a5aa8',0,-.42,0);B(arm,.26,.26,.26,skin,0,-1.0,0)});
   B(o.armL,.9,.75,.24,'#7a3a24',.06,-1.05,.3,.3,0,0);B(o.armL,.8,.66,.16,'#f4ecd8',.06,-1.03,.34,.3,0,0);
   B(o.armR,.22,.3,.22,'#4a3426',0,-1.2,.1);B(o.armR,.5,.16,.5,'#b0203a',0,-1.42,.1)},
  chef(o){const white='#ece8e0',skin='#e0a878',red='#d04a3a';
   both(s=>{const leg=s<0?o.legR:o.legL;B(leg,.55,.6,.6,'#3a3638',0,-.3,0);B(leg,.64,.22,.86,'#17141c',0,-.68,.12)});
   B(o.body,2.0,1.3,1.4,white,0,1.55,0);B(o.body,1.7,.4,1.55,white,0,1.5,.06);B(o.body,1.5,.45,1.2,'#d8d4cc',0,.85,0);both(s=>{for(let i=0;i<3;i++)L(o.body,.13,.13,.05,'#3a3638',s*.3,2.0-i*.36,.81)});B(o.body,1.2,.22,1.0,red,0,2.28,.05);B(o.body,.3,.45,.12,red,0,2.0,.72,.2,0,0);
   B(o.head,.95,.8,.84,skin,0,.4,0);L(o.head,.13,.1,.05,'#1a1208',-.2,.52,.44);L(o.head,.13,.1,.05,'#1a1208',.2,.52,.44);B(o.head,.3,.28,.24,'#d07860',0,.36,.5);both(s=>B(o.head,.42,.14,.14,'#4a3426',s*.26,.2,.46,0,0,s*.3));
   B(o.head,.9,.4,.82,'#ffffff',0,.98,0);B(o.head,1.15,.55,1.05,'#ffffff',0,1.42,0);B(o.head,.9,.25,.8,'#ffffff',.06,1.8,0,0,0,-.08);
   both(s=>{const arm=s<0?o.armR:o.armL;B(arm,.5,.9,.54,white,0,-.4,0);B(arm,.38,.34,.38,skin,0,-1.0,0)});
   B(o.armR,.14,.5,.14,'#6a4626',0,-1.15,.28,1.57,0,0);B(o.armR,.12,.95,1.0,'#b8c0cc',0,-1.0,1.0);L(o.armR,.13,.08,1.0,'#ffffff',0,-1.46,1.0);
   B(o.armL,.1,.9,.1,'#9badb7',0,-1.3,.2,1.2,0,0);B(o.armL,.34,.16,.34,'#9badb7',0,-1.14,.62)},
  goose(o){const white='#f4f0e0',shad='#d8d4c4',org='#df7126',steel='#9badb7';
   both(s=>{const leg=s<0?o.legR:o.legL;B(leg,.2,.7,.2,org,0,-.32,0);B(leg,.55,.12,.75,org,0,-.72,.2)});
   B(o.body,1.5,1.1,1.9,white,0,1.3,-.15);B(o.body,1.2,.4,1.5,shad,0,.78,-.15);B(o.body,.9,.55,.6,white,0,1.75,-1.25,.5,0,0);B(o.body,.5,.35,.45,white,0,2.1,-1.55,.7,0,0);B(o.body,1.25,.75,.2,steel,0,1.45,.86);L(o.body,.3,.3,.06,'#ffd040',0,1.45,.98,0,0,.785);
   B(o.head,.5,1.3,.5,white,0,.35,.1,.12,0,0);B(o.head,.82,.66,.86,white,0,1.2,.3);B(o.head,.5,.26,.6,org,0,1.08,.98);B(o.head,.4,.1,.5,'#b85a18',0,.92,.92);both(s=>{L(o.head,.06,.14,.14,'#1a1208',s*.42,1.34,.46);B(o.head,.08,.07,.26,'#3a2a18',s*.43,1.46,.46,s*.0,0,0)});
   B(o.head,.92,.3,.92,steel,0,1.64,.24);B(o.head,.6,.18,.6,'#c8d4e0',0,1.86,.24);B(o.head,.14,.55,.14,'#d04a3a',0,2.2,.2);B(o.head,.16,.22,.55,'#ff5a4a',0,2.42,-.02);
   both(s=>{const arm=s<0?o.armR:o.armL;B(arm,.22,.7,1.25,white,0,-.3,-.2);B(arm,.18,.4,.8,shad,0,-.7,-.45)});
   B(o.armR,.12,.12,2.9,'#8f563b',-.24,-.5,.7);B(o.armR,.26,.26,.55,'#cbdbfc',-.24,-.5,2.35);B(o.armR,.46,.46,.12,steel,-.24,-.5,.95);
   B(o.armL,.14,1.0,.9,'#5a7ab0',.24,-.45,.05);L(o.armL,.08,.3,.3,'#f4f0e0',.34,-.45,.05,.785,0,0)},
  lord(o){const green='#2e5a3a',dk='#1c3a26',skin='#d9a066',blk='#1a1820',gold='#ffd040';
   both(s=>{const leg=s<0?o.legR:o.legL;B(leg,.42,.8,.46,blk,0,-.4,0);B(leg,.5,.2,.8,'#4a2a1a',0,-.86,.14)});
   B(o.body,1.55,1.45,1.0,green,0,1.75,0);B(o.body,1.3,.35,1.05,dk,0,1.05,0);B(o.body,.55,.95,.08,'#f4ecd8',0,2.0,.51);B(o.body,.18,.75,.06,'#d04a3a',0,1.88,.57);both(s=>B(o.body,.26,1.05,.08,dk,s*.42,1.98,.53,0,0,-s*.14));L(o.body,.9,.07,.04,gold,0,1.36,.54);L(o.body,.16,.16,.06,gold,.34,1.28,.56);
   B(o.head,.86,.8,.78,skin,0,.4,0);L(o.head,.12,.1,.05,'#1a1208',-.2,.54,.4);both(s=>B(o.head,.4,.1,.1,'#3a2a20',s*.24,.24,.42,0,0,-s*.35));B(o.head,.34,.1,.08,'#8a3a3a',0,.1,.4);
   for(let i=0;i<8;i++){const a=i*TAU/8;L(o.head,.09,.09,.05,gold,.2+Math.cos(a)*.17,.54+Math.sin(a)*.17,.43)}L(o.head,.03,.6,.03,gold,.38,.2,.42,0,0,.15);
   B(o.head,1.25,.1,1.15,blk,0,.86,0);B(o.head,.82,.95,.74,blk,0,1.4,0);B(o.head,.86,.18,.78,'#d04a3a',0,1.02,0);
   both(s=>{const arm=s<0?o.armR:o.armL;B(arm,.38,1.0,.42,green,0,-.45,0);B(arm,.42,.14,.46,'#f4ecd8',0,-.94,0);B(arm,.3,.3,.3,skin,0,-1.12,0)});
   B(o.armL,.75,.7,.65,'#c8a06a',.1,-1.5,.1);B(o.armL,.36,.24,.34,'#a8804a',.1,-1.04,.1);L(o.armL,.1,.34,.04,'#2e5a3a',.1,-1.5,.44);
   B(o.armR,.1,1.6,.1,'#3a2416',-.05,-1.5,.25);B(o.armR,.22,.22,.22,gold,-.05,-.7,.25)}};
 const SHAPE={door:[2.45,1.08,.95],clock:[2.5,.68,0],chef:[2.25,1.22,.75],goose:[1.75,.86,.8],lord:[2.45,.98,1.0]};
 function mkGuard(k){const[headY,armX,legY]=SHAPE[k],g=grp(null),fl=grp(g),body=grp(fl),head=grp(body,0,headY,k==='goose'?.55:0),armR=grp(body,-armX,k==='goose'?1.75:2.4,0),armL=grp(body,armX,k==='goose'?1.75:2.4,0),legR=grp(fl,-.42,legY||.1,0),legL=grp(fl,.42,legY||.1,0);
  MAKE[k]({body,head,armR,armL,legR,legL});g.userData={fl,body,head,armR,armL,legR,legL,face:0,x:null,walk:0};return g}
 let last=0,dtk=0;
 function guard(Rn,e,t){const k=e.twg,o=keep('twg_'+k,()=>mkGuard(k)),u=o.userData,x=X(e.x),z=Z(e.y);
  if(u.e!==e){u.e=e;u.face=yaw(e.face);u.x=e.x;u.y=e.y}
  const moved=Math.hypot(e.x-u.x,e.y-u.y);u.x=e.x;u.y=e.y;u.walk=moved>.05?u.walk+Math.min(moved,6)*.16:u.walk*.8;
  const still=e.frz>0||e.stun>0,face=yaw(e.face),d=Math.atan2(Math.sin(face-u.face),Math.cos(face-u.face));if(!still)u.face+=d*Math.min(1,dtk*8);
  const rise=e.spawn>0?clamp(1-e.spawn/1.4,0,1):1,act=clamp(e.act/.9,0,1),swing=Math.sin(u.walk),bob=still?0:Math.sin(t*2.6)*.05;
  o.position.set(x,0,z);o.rotation.set(0,u.face,0);o.scale.setScalar(e.phase===2?1.1:1);u.fl.position.y=(rise-1)*3.2+(k==='clock'?.08+bob*2:0)+(moved>.05?Math.abs(swing)*.07:0);u.fl.scale.set(1,.7+.3*rise,1);
  u.legR.rotation.x=swing*.5;u.legL.rotation.x=-swing*.5;u.body.rotation.z=moved>.05?swing*.04:0;u.head.rotation.y=still?0:Math.sin(t*1.3)*.14;u.head.rotation.x=act*-.15+bob*.3;u.head.position.z=(k==='goose'?.55:0)+(k==='goose'&&e.move==='charge'?act*.7:0);
  const m=e.move,up=act>0?Math.sin(act*Math.PI*.85+.25):0;
  u.armR.rotation.x=-swing*.3;u.armL.rotation.x=swing*.3;u.armR.rotation.z=0;u.armL.rotation.z=0;
  if(k==='goose'){const flap=m==='feathers'||m==='honk'||e.phase===2;u.armR.rotation.z=flap?-up*1.3-(e.phase===2?.15+.12*Math.sin(t*11):0):0;u.armL.rotation.z=-u.armR.rotation.z}
  else if(m==='knock'||m==='pans'||m==='coins'||m==='shush')u.armR.rotation.x=-1.6*up;
  else if(m==='slam'||m==='stamp'||m==='cleaver'){u.armR.rotation.x=-2.8*up;if(m==='slam')u.armL.rotation.x=-2.8*up}
  else if(act>0){u.armR.rotation.x=u.armL.rotation.x=-2.4*up;u.armR.rotation.z=-.4*up;u.armL.rotation.z=.4*up}
  shade(e.x,e.y,17);glow(e.x,e.y,40,e.d.col,.3);spot(x,3,z+1.2,6.5,e.d.col,.5);
  if(e.spawn>0){ring(e.x,e.y,e.r*(1.4+e.spawn),e.d.col,.9);for(let i=0;i<10;i++){const a=i*TAU/10+t*3;cube(x+Math.cos(a)*1.6,((t*1.4+i*.13)%1)*3.4,z+Math.sin(a)*1.6,.22,e.d.col,1-e.spawn/1.4)}return}
  ring(e.x,e.y,e.r+5,e.d.col,.55,.085);
  if(e.hitT>0)halo(x,2.1,z+.6,3.4,'#ffffff',.5);
  if(e.phase===2){glow(e.x,e.y,56,'#ff3040',.16+.06*Math.sin(t*5));for(let i=0;i<5;i++){const w=(t*.9+i*.2)%1;cube(x+Math.sin(i*2.4+t)*1.1,.4+w*3,z+Math.cos(i*3.1)*1.1,.17*(1-w)+.05,'#ff5a3a',1-w)}}
  if(still)for(let i=0;i<3;i++){const a=t*6+i*2.1;cube(x+Math.cos(a)*.9,4.3,z+Math.sin(a)*.9,.2,e.frz>0?'#a8e8ff':'#ffe040')}
  if(k==='clock')for(let i=0;i<5;i++){const a=t*1.5+i*TAU/5;line(pBar,x+Math.cos(a)*1.7,1.5+Math.sin(t*2+i)*.3,z+Math.sin(a)*1.7,x+Math.cos(a+.22)*1.7,1.52+Math.sin(t*2+i)*.3,z+Math.sin(a+.22)*1.7,.34,'#f4ecd8',1)}
  if(e.mark>0)cube(x,4.5,z,.3,'#ff3a3a')}
 /* ---------- floor shapes: flat meshes of our own, so they read on light and dark floors alike ---------- */
 // All of them share one mesh with a colour and opacity per corner, so a floor full of warnings is still one draw call.
 const N=36,VMAX=14000,FP=new Float32Array(VMAX*3),FC=new Float32Array(VMAX*4),FI=new Uint16Array(VMAX*3),COL=new Map(),tint=new THREE.Color();
 let nv=0,ni=0,cr=1,cg=1,cb=1,ca=1;
 const mkFlat=()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(FP,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('color',new THREE.BufferAttribute(FC,4).setUsage(THREE.DynamicDrawUsage));g.setIndex(new THREE.BufferAttribute(FI,1).setUsage(THREE.DynamicDrawUsage));
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,fog:false}));m.frustumCulled=false;m.renderOrder=1;const w=new THREE.Group();w.add(m);w.userData.m=m;return w};
 // a band of n pieces is about to be written: false when the mesh is full
 function band(n,col,op){if(nv+n*2+2>VMAX||op<=0)return false;let c=COL.get(col);if(!c){tint.set(col);COL.set(col,c=[tint.r,tint.g,tint.b])}cr=c[0];cg=c[1];cb=c[2];ca=Math.min(1,op);for(let i=0;i<n;i++){const a=nv+i*2;FI[ni++]=a;FI[ni++]=a+1;FI[ni++]=a+2;FI[ni++]=a+1;FI[ni++]=a+3;FI[ni++]=a+2}return true}
 function vert(x,h,z){const i=nv*3,j=nv*4;FP[i]=x;FP[i+1]=h;FP[i+2]=z;FC[j]=cr;FC[j+1]=cg;FC[j+2]=cb;FC[j+3]=ca;nv++}
 function flush(){if(!nv)return;const g=keep('twflat',mkFlat).userData.m.geometry,p=g.attributes.position,c=g.attributes.color,ix=g.index;g.setDrawRange(0,ni);p.clearUpdateRanges();p.addUpdateRange(0,nv*3);p.needsUpdate=true;c.clearUpdateRanges();c.addUpdateRange(0,nv*4);c.needsUpdate=true;ix.clearUpdateRanges();ix.addUpdateRange(0,ni);ix.needsUpdate=true;nv=ni=0}
 const inX=x=>clamp(x,TS,PW-TS),inY=y=>clamp(y,TS,PH-TS);
 function sec(x,y,a,half,r0,r1,h,col,op){if(!band(N,col,op))return;for(let i=0;i<=N;i++){const q=a-half+i*2*half/N,c=Math.cos(q),s=Math.sin(q);vert(X(inX(x+c*r0)),h,Z(inY(y+s*r0)));vert(X(inX(x+c*r1)),h,Z(inY(y+s*r1)))}}
 function strip(x,y,a,len,hw,h,col,op){const c=Math.cos(a),s=Math.sin(a),n=Math.abs(c*s)<.001?1:18;if(!band(n,col,op))return;for(let i=0;i<=n;i++){const l=len*i/n,cx=x+c*l,cy=y+s*l;vert(X(inX(cx+s*hw)),h,Z(inY(cy-c*hw)));vert(X(inX(cx-s*hw)),h,Z(inY(cy+c*hw)))}}
 const seg=(x1,y1,x2,y2,w,col,op,h=.13)=>strip(x1,y1,Math.atan2(y2-y1,x2-x1),Math.hypot(x2-x1,y2-y1),w/U/2,h,col,op);
 // a circle's edge as one flat band, leaving out what is beyond the walls and what falls in the gap
 function hoop(x,y,r,gap,col,w,op,h){if(r<1||!band(N,col,op))return;const a0=gap?gap.a+gap.half:0,span=gap?TAU-gap.half*2:TAU,hw=w/U/2;for(let i=0;i<=N;i++){const a=a0+span*i/N,c=Math.cos(a),s=Math.sin(a),mx=x+c*r,my=y+s*r,out=mx<TS||mx>PW-TS||my<TS||my>PH-TS,r0=out?r:r-hw,r1=out?r:r+hw;vert(X(inX(x+c*r0)),h,Z(inY(y+s*r0)));vert(X(inX(x+c*r1)),h,Z(inY(y+s*r1)))}}
 function shape(q,t){const u=1-clamp(q.t/q.w0,0,1),on=q.t>0,flash=on?0:clamp(q.flash/.22,0,1),edge=u>.7&&Math.floor(u*24)%2?'#ffffff':'#ffd040';
  if(q.k==='wave'){if(on){hoop(q.x,q.y,10+u*16,null,q.col,.2,1,.2);if(q.gap)sec(q.x,q.y,q.gap.a,q.gap.half,18,48,.12,'#40ff80',.5);else ring(q.x,q.y,22,edge,.9,.16)}
    else{hoop(q.x,q.y,q.r,q.gap,'#ffffff',.22,1,.45);hoop(q.x,q.y,q.r-4,q.gap,q.col,.42,.9,.3);hoop(q.x,q.y,q.r+4,q.gap,q.col,.3,.7,.2)}return}
  if(!q.dmg&&q.k==='line')return;
  if(q.k==='circ'){if(on){sec(q.x,q.y,0,Math.PI,0,q.r,.11,RED,.22+.08*u);sec(q.x,q.y,0,Math.PI,0,q.r*u,.12,RED,.34);hoop(q.x,q.y,q.r,null,edge,.14,1,.14)}else{sec(q.x,q.y,0,Math.PI,0,q.r,.14,q.col,.7*flash);hoop(q.x,q.y,q.r,null,'#ffffff',.18,flash,.16)}}
  else if(q.k==='cone'){if(on){sec(q.x,q.y,q.a,q.half,0,q.r,.11,RED,.22+.08*u);sec(q.x,q.y,q.a,q.half,0,q.r*u,.12,RED,.34);sec(q.x,q.y,q.a,q.half,q.r-2,q.r,.13,edge,.95);for(const s of[-1,1]){const b=q.a+s*q.half;strip(q.x,q.y,b,q.r,.9,.13,edge,.95)}}else sec(q.x,q.y,q.a,q.half,0,q.r,.14,q.col,.7*flash)}
  else if(q.k==='line'){if(on){strip(q.x,q.y,q.a,q.len,q.hw,.11,RED,.24);strip(q.x,q.y,q.a,q.len*u,q.hw,.12,RED,.4);for(const s of[-1,1])strip(q.x+s*Math.sin(q.a)*q.hw,q.y-s*Math.cos(q.a)*q.hw,q.a,q.len,.8,.13,edge,.95)}else strip(q.x,q.y,q.a,q.len,q.hw,.14,q.col,.7*flash)}
  else if(q.k==='rect'){const x=q.x-q.w/2,y1=q.y-q.h/2,y2=q.y+q.h/2;if(on){strip(x,q.y,0,q.w,q.h/2,.11,RED,.2+.3*u);for(const[a,b,c,d]of[[x,y1,x+q.w,y1],[x,y2,x+q.w,y2],[x,y1,x,y2],[x+q.w,y1,x+q.w,y2]])seg(inX(a),inY(b),inX(c),inY(d),.14,edge,1)}else{strip(x,q.y,0,q.w,q.h/2,.14,q.col,.7*flash);if(flash>.4)for(let i=0;i<4;i++)cube(X(q.x+(i-1.5)*9),.3+(1-flash)*2,Z(q.y+(i%2?8:-8)),.35,'#c8a06a',flash)}}
  else if(q.k==='ring'){if(q.gap){const a=q.gap.a+Math.PI,half=Math.PI-q.gap.half;if(on){sec(q.x,q.y,a,half,q.r0,q.r1,.11,RED,.24+.1*u);sec(q.x,q.y,a,half,q.r0,q.r0+(q.r1-q.r0)*u,.12,RED,.34);hoop(q.x,q.y,q.r0,q.gap,edge,.14,1,.14);hoop(q.x,q.y,q.r1,q.gap,edge,.14,1,.14);sec(q.x,q.y,q.gap.a,q.gap.half,q.r0,q.r1,.12,'#40ff80',.3)}else sec(q.x,q.y,a,half,q.r0,q.r1,.14,q.col,.7*flash)}
    else{const red=on?RED:q.col,op=on?.22+.2*u:.7*flash,R0=on?q.r0+(1-u)*0:q.r0;for(let y=TS+4;y<PH-TS;y+=8){const dy=y-q.y,w=Math.abs(dy)<R0?Math.sqrt(R0*R0-dy*dy):0;if(!w)strip(TS,y,0,PW-TS*2,4,.11,red,op);else{if(q.x-w>TS)strip(TS,y,0,q.x-w-TS,4,.11,red,op);if(q.x+w<PW-TS)strip(q.x+w,y,0,PW-TS-q.x-w,4,.11,red,op)}}
     if(on){disk(q.x,q.y,q.r0,'#30ff90',.3,.12);hoop(q.x,q.y,q.r0,null,'#ffffff',.2,1,.16);hoop(q.x,q.y,q.r0+(1-u)*60,null,'#80ffc0',.12,.9,.16);line(pBar,X(q.x),0,Z(q.y),X(q.x),4.5,Z(q.y),.3,'#80ffb0',.35)}}}
  if(on&&q.fx==='anvil'){const h=.5+(1-u)*(1-u)*10,x=X(q.x),z=Z(q.y);line(pBar,x-.75,h+.55,z,x+.75,h+.55,z,.42,'#8a8692',1);line(pBar,x-.25,h+.2,z,x+.25,h+.2,z,.34,'#55525c',1);line(pBar,x-.55,h-.1,z,x+.55,h-.1,z,.26,'#6a6670',1)}
  else if(on&&q.fx==='egg'){const h=Math.sin(u*Math.PI)*3+(1-u)*.8+.4;cube(X(q.x),h,Z(q.y),.6,'#f4f0e0');halo(X(q.x),h,Z(q.y),1.4,'#fff0c0',.5)}
  else if(!on&&q.fx==='bolt'){let x=X(q.x),z=Z(q.y),y=9;for(let i=1;i<=6;i++){const nx=X(q.x+(i<6?((i*37)%11)-5:0)),ny=9-i*1.5;line(pBar,x,y,z,nx,ny,z,.2,'#fff090',flash);x=nx;y=ny}halo(X(q.x),.6,Z(q.y),4,'#fff8c0',flash);spot(X(q.x),2,Z(q.y),8,'#fff8c0',flash)}
  else if(on&&q.fx==='books'){const c=Math.cos(q.a),s=Math.sin(q.a),h=1+(1-u)*5;for(let i=1;i<5;i++){const l=q.len*i/5,x=inX(q.x+c*l),y=inY(q.y+s*l);line(pBar,X(x-4),h,Z(y),X(x+4),h,Z(y),.45,i%2?'#7a3a24':'#2c4a8a',1)}}
  else if(on&&q.fx==='slam'){const h=1+(1-u)*7;cube(X(q.x),h,Z(q.y),1.1,'#2c4a8a');cube(X(q.x),h+.7,Z(q.y),.6,'#e8b04a')}}
 /* ---------- the trap floors (drawn where the goal rooms are drawn) ---------- */
 const mkSaw=()=>{const g=grp(null),wheel=grp(g,0,.35,0),steel=new THREE.MeshLambertMaterial({color:'#b8c4d0'});const d=new THREE.Mesh(new THREE.CylinderGeometry(.95,.95,.16,18),steel);d.rotation.x=Math.PI/2;wheel.add(d);for(let i=0;i<10;i++){const a=i*TAU/10;B(wheel,.3,.3,.12,'#e8f0f8',Math.cos(a)*1.02,Math.sin(a)*1.02,0,0,0,a+.5)}const hub=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.3,10),new THREE.MeshLambertMaterial({color:'#8a3a2a'}));hub.rotation.x=Math.PI/2;wheel.add(hub);g.userData.wheel=wheel;return g};
 const mkLamp=()=>{const g=grp(null);B(g,.5,.18,.5,'#35343a',0,.09,0);B(g,.18,1.5,.18,'#595652',0,.9,0);B(g,.62,.1,.62,'#35343a',0,1.64,0);B(g,.62,.12,.62,'#35343a',0,2.24,0);both(a=>both(b=>B(g,.08,.56,.08,'#35343a',a*.26,1.94,b*.26)));g.userData.on=L(g,.36,.46,.36,'#ffe07a',0,1.94,0);g.userData.off=B(g,.34,.42,.34,'#5a4a2a',0,1.94,0);return g};
 const mkBell=()=>{const g=grp(null),swing=grp(g,0,2.3,0);both(s=>B(g,.2,2.4,.2,'#6a4626',s*.95,1.2,0));B(g,2.2,.2,.3,'#6a4626',0,2.45,0);B(swing,.3,.22,.3,'#a8761a',0,-.12,0);B(swing,.8,.7,.8,'#e8b04a',0,-.55,0);B(swing,1.15,.22,1.15,'#ffd060',0,-.98,0);B(swing,.24,.3,.24,'#8a6426',0,-1.2,0);g.userData.swing=swing;return g};
 const mkSlot=()=>{const g=grp(null);B(g,.55,.7,.95,'#5a4a3a',0,.55,0);L(g,.58,.14,.55,'#0c0806',0,.55,0);return g};
 goalDraw.tw_saws=(Rn,g,t)=>{g.saws.forEach((s,i)=>{seg(s.x0,s.y0,s.x1,s.y1,.3,'#2a1a1a',.85,.06);seg(s.x0,s.y0,s.x1,s.y1,.08,'#ff5a3a',.7,.1);if(g.done)return;const[x,y]=T.sawAt(s,g.t),[x2,y2]=T.sawAt(s,g.t+.05),o=keep('twsaw'+i,mkSaw);o.position.set(X(x),0,Z(y));o.rotation.y=s.y0===s.y1?0:Math.PI/2;o.userData.wheel.rotation.z=(x2+y2>x+y?-1:1)*t*11;shade(x,y,9);ring(x,y,11,'#ff3a2a',.8,.11,1);glow(x,y,24,'#ff5a3a',.25)});
  g.cr.forEach((c,i)=>{if(c.got||g.done)return;const h=1.1+Math.sin(t*3+i)*.18,x=X(c.x),z=Z(c.y);cube(x,h,z,.75,'#5fcde4');cube(x,h+.55,z,.34,'#ffffff');halo(x,h,z,2.4,'#8ff0ff',.7);ring(c.x,c.y,10,'#8ff0ff',.8);spot(x,2,z,4.5,'#8ff0ff',.6)})};
 goalDraw.tw_fall=(Rn,g,t)=>{sink((x,y)=>g.st[y*RW+x]===2&&!g.done?2:0,dtk);if(!g.done)for(let i=0;i<g.st.length;i++){if(!g.st[i])continue;const x=i%RW*TS,y=Math.floor(i/RW)*TS,blink=Math.floor(t*10)%2;
    if(g.st[i]===2){strip(x,y+TS/2,0,TS,TS/2,.105,'#030206',1);strip(x+3,y+TS/2,0,TS-6,TS/2-3,.108,'#1a0c1c',1);continue}strip(x+1,y+TS/2,0,TS-2,TS/2-1,.11,'#ff5a2a',blink?.45:.22);seg(x+3,y+4,x+9,y+8,.12,'#140c08',1,.13);seg(x+9,y+8,x+12,y+13,.12,'#140c08',1,.13);seg(x+9,y+8,x+13,y+5,.1,'#140c08',1,.13)}
  g.lamps.forEach((q,i)=>{const o=keep('twlamp'+i,mkLamp),x=X(q.x),z=Z(q.y);o.position.set(x,0,z);o.userData.on.visible=!!q.lit;o.userData.off.visible=!q.lit;ring(q.x,q.y,13,q.lit?'#ffd060':'#8a7a4a',q.lit?.9:.6+.3*Math.sin(t*4));if(q.lit){halo(x,1.94,z,2.2,'#ffd060',.8);spot(x,2.4,z,5,'#ffd060',.7)}})};
 goalDraw.tw_arrows=(Rn,g,t)=>{for(let y=2;y<=10;y++)both(s=>{const o=keep('twslot'+y+(s>0?'r':'l'),mkSlot);o.position.set(X(s>0?PW-TS*.75:TS*.75),0,Z((y+.5)*TS))});
  for(const q of g.lanes){const a=q.at,len=(q.col?PH:PW)-TS*2;if(q.t>0){const u=1-q.t/.95;if(q.col)strip(a,TS,Math.PI/2,len,6,.11,RED,.22+.3*u);else strip(TS,a,0,len,6,.11,RED,.22+.3*u);for(const s of[-6,6]){if(q.col)seg(a+s,TS,a+s,PH-TS,.12,'#ffd040',.95);else seg(TS,a+s,PW-TS,a+s,.12,'#ffd040',.95)}}
   else{const u=clamp(1-q.fly/.3,0,1);for(let k=0;k<4;k++){const s=((u*.9+k*.25)%1)*len,at=TS+(q.side?len-s:s),d=q.side?-1:1;if(q.col){line(pBar,X(a),1,Z(at-d*7),X(a),1,Z(at+d*5),.16,'#d9a066',1);cube(X(a),1,Z(at+d*6),.26,'#ffffff')}else{line(pBar,X(at-d*7),1,Z(a),X(at+d*5),1,Z(a),.16,'#d9a066',1);cube(X(at+d*6),1,Z(a),.26,'#ffffff')}}}}
  const b=g.bells[g.i];if(b&&!g.done){const o=keep('twbell',mkBell);o.position.set(X(b.x),0,Z(b.y));o.userData.swing.rotation.z=Math.sin(t*3)*.18;ring(b.x,b.y,13+Math.sin(t*5)*2,'#ffd060',.9);halo(X(b.x),1.6,Z(b.y),2.6,'#ffd060',.5);spot(X(b.x),2.4,Z(b.y),5,'#ffd060',.7)}};
 /* ---------- the way home, powers and looks ---------- */
 const mkHome=()=>{const g=grp(null);both(s=>B(g,.34,2.5,.5,'#8f563b',s*.82,1.25,0));B(g,2.0,.34,.56,'#d9a066',0,2.6,0);B(g,1.3,2.3,.1,'#120d0b',0,1.2,-.12);L(g,.16,.16,.1,'#ffd860',.34,1.2,-.04);return g};
 const mkCape=()=>{const g=grp(null),flap=grp(g,0,1.55,-.36);B(flap,.95,.5,.1,'#f4f0e0',0,-.22,0);B(flap,1.08,.55,.09,'#e8e4d4',0,-.7,-.04);for(let i=-2;i<=2;i++)B(flap,.2,.34,.08,'#f4f0e0',i*.23,-1.1+Math.abs(i)*.05,-.07);L(flap,.18,.14,.06,'#df7126',-.38,.06,.02);L(flap,.18,.14,.06,'#df7126',.38,.06,.02);g.userData.flap=flap;return g};
 const mkHat=()=>{const g=grp(null);B(g,.66,.26,.62,'#ffffff',0,.1,0);B(g,.86,.42,.8,'#ffffff',0,.44,0);B(g,.62,.18,.58,'#f0ece4',.05,.73,0,0,0,-.1);return g};
 function looks(Rn,t,hg){const p=Rn.p;if(!hg||!hg.visible)return;const x=hg.position.x,y=hg.position.y,z=hg.position.z;
  if(T.look('brass')){ring(p.x,p.y,11,'#ffd860',.95,.11,1);ring(p.x,p.y,14,'#e8b04a',.5,.1,1);for(let i=0;i<4;i++){const a=t*1.6+i*TAU/4;cube(x+Math.cos(a)*1.35,.25,z+Math.sin(a)*1.35,.14,'#ffe890')}}
  if(T.look('coins')){glow(p.x,p.y,24,'#8ee060',.55);for(let i=0;i<5;i++){const w=(t*.7+i*.2)%1,a=i*2.4+t;cube(x+Math.cos(a)*.75,y+.2+w*2.4,z+Math.sin(a)*.75,.13*(1-w)+.05,'#a8ff70',1-w)}}
  if(T.look('cape')){const o=keep('twcape',mkCape);o.position.set(x,y,z);o.rotation.y=hg.rotation.y;o.userData.flap.rotation.x=.16+(Math.hypot(p.mx||0,p.my||0)>.2?.5+.12*Math.sin(t*12):.05*Math.sin(t*2))}
  if(T.look('hat')){const o=keep('twhat',mkHat);o.position.set(x,y+2.32,z);o.rotation.y=hg.rotation.y}
  if(T.look('pages'))for(let i=0;i<4;i++){const a=t*1.7+i*TAU/4,h=y+1.2+Math.sin(t*2.3+i)*.35;line(pBar,x+Math.cos(a)*1.35,h,z+Math.sin(a)*1.35,x+Math.cos(a+.24)*1.35,h+.05,z+Math.sin(a+.24)*1.35,.3,'#f4ecd8',1)}}
 function powers(Rn,t){const f=Rn.twf,p=Rn.p,x=X(p.x),z=Z(p.y);
  if(f.orbs)for(const o of f.orbs){const h=.55+Math.sin(o.t*5)*.15;cube(X(o.x),h,Z(o.y),.32,'#ff4a5a');halo(X(o.x),h,Z(o.y),.9,'#ff4a5a',.6)}
  if(f.bombs)for(const b of f.bombs){const u=clamp(b.t/.36,0,1),bx=b.x+(b.tx-b.x)*u,by=b.y+(b.ty-b.y)*u,h=.5+Math.sin(u*Math.PI)*2.4;cube(X(bx),h,Z(by),.48,'#45434c');cube(X(bx),h+.36,Z(by),.16,'#ff8a3a');halo(X(bx),h+.4,Z(by),.9,'#ff8a3a',.7)}
  if(f.echo){const u=1-clamp(f.echo.t/.55,0,1),ex=X(f.echo.x),ez=Z(f.echo.y);line(pBar,ex,0,ez,ex,1.9,ez,.8,'#8a7aff',.5);cube(ex,2.1,ez,.55,'#b0a0ff',.6);ring(f.echo.x,f.echo.y,36*u,'#8a7aff',.9)}
  if(T.has('blades'))for(let i=0;i<T.N.blades;i++){const a=f.t*3.6+i*TAU/T.N.blades,bx=p.x+Math.cos(a)*30,by=p.y+Math.sin(a)*24,s=Math.sin(a),c=Math.cos(a);line(pBar,X(bx-s*7),1.1,Z(by+c*7),X(bx+s*7),1.1,Z(by-c*7),.2,'#dfeeff',1);halo(X(bx),1.1,Z(by),1,'#a8d0ff',.5)}
  if(f.mirror)for(let i=0;i<8;i++){const a=t*2+i*TAU/8;cube(x+Math.cos(a)*1.3,1.3+Math.sin(t*4+i)*.15,z+Math.sin(a)*1.3,.17,'#dff0ff')}
  if(T.has('bubble'))ring(p.x,p.y,T.N.bubbleR,'#7af0ff',.35,.09,1)}
 function draw(Rn,t,hg){dtk=clamp(t-last,0,.05);last=t;
  const soup=Rn.twG&&Rn.twG.soup;if(soup&&soup.room===Rn.room){disk(soup.x,soup.y,20,'#e8a046',.45,.1);ring(soup.x,soup.y,20,'#ffd080',.9);for(let i=0;i<5;i++){const w=(t*.8+i*.2)%1;cube(X(soup.x+Math.sin(i*2.4)*13),.2+w,Z(soup.y+Math.cos(i*3.1)*11),.16*(1-w)+.05,'#ffe0b0',1-w)}}
  looks(Rn,t,hg);const tc=Rn.tc,f=Rn.twf;if(!tc||!f)return;
  for(const e of Rn.ents){if(e.twg)guard(Rn,e,t);else if(e.ghost&&e.spawn<=0){ring(e.x,e.y,e.r+4,'#a8c8ff',.7,.1,1);glow(e.x,e.y,e.r*2.6,'#8a9aff',.35)}}
  const h=Rn.room.twHome;if(h){const o=keep('twhome',mkHome);o.position.set(X(h.x),0,Z(h.y)-.4);ring(h.x,h.y,11+Math.sin(t*3),'#8fe0ff',.9);glow(h.x,h.y,30,'#8fe0ff',.35)}
  for(const q of f.tg)shape(q,t);
  if(!f.done&&T.rule('well')){const cx=PW/2,cy=PH/2;disk(cx,cy,9,'#05030c',.95,.12);for(let i=0;i<4;i++){const r=46-((t*22+i*11.5)%46);if(r>6)ring(cx,cy,r,'#5fcde4',.25+.5*(1-r/46),.1,1)}for(let i=0;i<14;i++){const w=(i/14+t*.55)%1,r=(1-w)*48,a=i*2.4+t*1.6+w*4;cube(X(cx+Math.cos(a)*r),.2,Z(cy+Math.sin(a)*r),.14,i%2?'#5fcde4':'#ffffff')}}
  powers(Rn,t)}
 // (the trap floors write their shapes before this runs, so the shared mesh is sent off only afterwards)
 const F=(Rn,t,hg)=>{draw(Rn,t,hg);flush()};F.looks=looks;return F}
