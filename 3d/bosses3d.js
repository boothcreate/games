// 4.0 boss fights in 3D: cover in the boss rooms, the poses that tell an attack, the guard shimmer, the dazed look and the champion's crown.
// The rules are in ../index.html (4.0 BOSS FIGHTS). Everything here only reads them: e.bf on a boss, room.cov, R.bfDim.
import * as THREE from 'three';
import {mergeGeometries} from './lib/BufferGeometryUtils.js';

export function makeBosses({world,U,X,Z,cube,halo,glow,ring,disk,gline,arc}){
const TAU=Math.PI*2,box=new THREE.BoxGeometry(1,1,1),cone=new THREE.ConeGeometry(.5,1,6),cyl=new THREE.CylinderGeometry(.5,.5,1,9),gem=new THREE.OctahedronGeometry(.5),dome=new THREE.SphereGeometry(.5,10,6,0,TAU,0,Math.PI/2);
const mats={},M=(c,glow=0)=>mats[c+glow]||(mats[c+glow]=glow?new THREE.MeshBasicMaterial({color:c,toneMapped:false}):new THREE.MeshLambertMaterial({color:c,flatShading:true}));
const T=16*U;
// One piece of cover becomes two shapes: the lit one and the glowing one (it was 6 to 25 draws each, twice with the shadow).
const litM=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}),gloM=new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false});
function melt(g){const by=[[],[]];for(const m of[...g.children]){m.updateMatrix();const a=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();a.deleteAttribute('uv');a.applyMatrix4(m.matrix);const n=a.attributes.position.count,c=new Float32Array(n*3),k=m.material.color;for(let i=0;i<n;i++){c[i*3]=k.r;c[i*3+1]=k.g;c[i*3+2]=k.b}a.setAttribute('color',new THREE.BufferAttribute(c,3));by[m.castShadow?0:1].push(a);g.remove(m)}
 by.forEach((l,i)=>{if(!l.length)return;const m=new THREE.Mesh(mergeGeometries(l),i?gloM:litM);m.castShadow=!i;m.receiveShadow=true;m.userData.own=1;g.add(m);for(const a of l)a.dispose()})}
const drop=g=>{world.remove(g);for(const m of g.children)if(m.userData.own)m.geometry.dispose()};
/* ---------- cover: one little monument per piece, its cells side by side ---------- */
function build(q){const g=new THREE.Group(),n=q.cells.length,add=(geo,c,x,y,z,sx,sy,sz,o={})=>{const m=new THREE.Mesh(geo,M(c,o.glow));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.set(o.rx||0,o.ry||0,o.rz||0);m.castShadow=!o.glow;m.receiveShadow=true;g.add(m);return m};
 let s=q.cells[0][0]*31+q.cells[0][1]*17;const r=()=>(s=(s*9301+49297)%233280)/233280;
 for(const[cx,cy]of q.cells){const x=(cx+.5)*16*U-q.x*U,z=(cy+.5)*16*U-q.y*U,k=q.k;
  if(k==='tomb'){add(box,'#8f8a98',x,.12,z,T*.98,.24,T*.9);add(box,'#a8a2b2',x,.95,z,T*.8,1.5,T*.42,{rz:(r()-.5)*.08});add(cyl,'#a8a2b2',x,1.7,z,T*.8,T*.42,T*.5,{rx:Math.PI/2});add(box,'#4a4454',x,1.2,z+T*.22,.12,.7,.04);add(box,'#4a4454',x,1.36,z+T*.22,.46,.12,.04)}
  else if(k==='sac'){for(let i=0;i<3;i++)add(dome,i%2?'#e8e0f0':'#c8bcd8',x+(r()-.5)*T*.5,0,z+(r()-.5)*T*.45,T*(.75+r()*.35),T*(1.5+r()*.9),T*(.75+r()*.3));for(let i=0;i<4;i++)add(box,'#f4f0ff',x+(r()-.5)*T,.05+r()*.3,z+(r()-.5)*T,T*(.6+r()),.04,.04,{ry:r()*3,rz:(r()-.5)*.6})}
  else if(k==='grave'){add(box,'#4a5262',x,.1,z,T,.2,T*.9);add(box,'#6a7488',x,1,z,T*.86,1.7,T*.36,{rz:(r()-.5)*.12});add(box,'#6a7488',x,1.95,z,T*.6,.3,T*.36);add(gem,'#8ff0ff',x,1.4,z+T*.2,.36,.5,.1,{glow:1})}
  else if(k==='rib'){add(cyl,'#8a8070',x,.16,z,T*.95,.32,T*.95);for(let i=0;i<4;i++)add(cyl,i%2?'#e0d6c3':'#cfc4ae',x+(r()-.5)*.16,.55+i*.52,z+(r()-.5)*.16,T*(.62-i*.07),.54,T*(.62-i*.07));add(cone,'#e0d6c3',x+.2,2.6,z,.45,.9,.45,{rz:-.4})}
  else if(k==='ice'){add(box,'#9fd8f0',x,.15,z,T*.95,.3,T*.95);for(let i=0;i<5;i++)add(cone,i%2?'#e8fbff':'#8fd0f0',x+(r()-.5)*T*.6,.3+(i?.55:1.05),z+(r()-.5)*T*.6,T*(i?.42:.7),i?1.1+r()*.6:2.1,T*(i?.42:.7),{rx:(r()-.5)*.35,rz:(r()-.5)*.35})}
  else if(k==='column'){add(box,'#3a6a5a',x,.14,z,T,.28,T);add(cyl,'#6a9a88',x,1.05,z,T*.86,1.55,T*.86);add(cyl,'#8ab8a4',x,1.88,z,T*.96,.14,T*.96);add(cyl,'#6a9a88',x-T*.08,2.14,z-T*.06,T*.7,.4,T*.7);add(box,'#8ab8a4',x+T*.14,2.42,z-T*.12,T*.26,.34+r()*.3,T*.26);add(box,'#99e550',x+T*.2,.8,z+T*.32,.2,.5,.06)}
  else if(k==='shroom'){const h=1.4+r()*.5;add(cyl,'#f0dcc4',x,h/2,z,T*.42,h,T*.42);add(dome,'#d77bba',x,h-.15,z,T*1.45,T*1.05,T*1.45);for(let i=0;i<4;i++)add(box,'#fff8f0',x+Math.sin(i*1.6)*T*.42,h+.3,z+Math.cos(i*1.6)*T*.42,.2,.08,.2)}
  else if(k==='crystal'){add(box,'#2a1f5a',x,.12,z,T*.95,.24,T*.95);add(gem,'#a26cff',x,1.25,z,T*.8,2.4,T*.8,{glow:1,ry:r()*3});for(let i=0;i<3;i++)add(gem,'#6a48c8',x+(r()-.5)*T*.7,.5,z+(r()-.5)*T*.7,T*.35,1+r(),T*.35,{rz:(r()-.5)*.5})}
  else if(k==='pipe'){add(box,'#6b5a3a',x,.14,z,T,.28,T);add(cyl,'#b08850',x,1.05,z,T*.66,1.6,T*.66);for(const y of[.45,1.3,1.85])add(cyl,'#e8b04a',x,y,z,T*.8,.16,T*.8);add(cyl,'#3a3020',x,2,z,T*.4,.2,T*.4)}
  else if(k==='altar'){add(box,'#5e2a35',x,.4,z,T*.95,.8,T*.8);add(box,'#c8bfae',x,.9,z,T*1.05,.2,T*.9);add(box,'#d04a3a',x,.55,z+T*.42,T*.4,.5,.04);for(const d of[-.28,.28]){add(cyl,'#e8dcc8',x+d,1.22,z,.14,.45,.14);add(cone,'#ffb040',x+d,1.55,z,.14,.24,.14,{glow:1})}}
  else if(k==='obelisk'){add(box,'#b08848',x,.14,z,T,.28,T);add(box,'#d8ac60',x,1.2,z,T*.6,2,T*.6);add(cone,'#f2c14e',x,2.45,z,T*.85,.6,T*.85,{ry:Math.PI/4});add(box,'#30b0a0',x,1.5,z+T*.31,.3,.3,.04,{rz:.785})}
  else if(k==='rod'){add(box,'#46546e',x,.16,z,T*.9,.32,T*.9);add(box,'#8a96b8',x,.62,z,T*.55,.6,T*.55);add(cyl,'#c88a50',x,1.6,z,.18,1.7,.18);for(let i=1;i<4;i++)add(cyl,'#e0a860',x,.9+i*.4,z,.55-i*.08,.08,.55-i*.08);add(gem,'#8ff0ff',x,2.6,z,.36,.36,.36,{glow:1})}
  else{add(cyl,'#2a1c28',x,.08,z,T*1.02,.16,T*1.02);add(gem,'#7a5a62',x,.75,z,T*1.2,2.1,T*1.1,{ry:r()*3,rz:(r()-.5)*.35});for(let i=0;i<3;i++)add(gem,i%2?'#8a6a6a':'#6a4a58',x+(r()-.5)*T*.75,.35+r()*.2,z+(r()-.5)*T*.7,T*(.5+r()*.25),.7+r()*.6,T*(.5+r()*.25),{ry:r()*3,rz:(r()-.5)*.8});add(gem,'#ff9040',x+.12,.95,z+T*.36,.2,.55,.12,{glow:1,rz:.5});add(gem,'#ffd870',x-.3,.5,z+T*.34,.14,.34,.1,{glow:1,rz:-.6})}
 }
 melt(g);
 // cracks show when it has taken a hit
 g.userData.cracks=[];for(let i=0;i<4;i++){const c=add(box,'#140c12',(r()-.5)*T*n*.7,.5+r()*.9,T*.5,.07,.5+r()*.4,.06,{rz:(r()-.5)*1.6,glow:1});c.visible=false;g.userData.cracks.push(c)}
 return g}
const live=new Map();let room=null;
function covers(Rn,dt){const rm=Rn.room;if(rm!==room){for(const g of live.values())drop(g);live.clear();room=rm}
 const L=rm.cov||[];for(const[q,g]of live)if(q.hp<=0||!L.includes(q)){drop(g);live.delete(q)}
 for(const q of L){if(q.hp<=0)continue;let g=live.get(q);if(!g){g=build(q);g.userData.up=Rn.time-q.born<.5?0:1;live.set(q,g);world.add(g)}
  const u=g.userData;if(u.up<1)u.up=Math.min(1,u.up+dt*3);if(q.hitT>0)q.hitT-=dt;
  g.position.set(X(q.x)+(q.hitT>0?Math.sin(q.hitT*90)*.12:0),(u.up-1)*2,Z(q.y));
  u.cracks.forEach((c,i)=>c.visible=q.hp<q.max&&i<(q.max-q.hp)*2);if(q.hp===1&&Math.random()<dt*3)cube(X(q.x)+Math.random()-.5,.2,Z(q.y)+.6,.12,'#a09890')}}
/* ---------- the boss itself ---------- */
const height=(v,e)=>{if(!v.bfH){const b=new THREE.Box3().setFromObject(v.g);v.bfH=Math.max(1.6,Math.min(5,b.max.y))}return v.bfH};
// Called for every boss right after it has been placed and animated.
function pose(Rn,e,v,t){const F=e.bf,g=v.g,p=Rn.p;height(v,e);g.rotation.order='YXZ';
 if(v.rig&&F.mv&&F.pose==='strike'&&v.bfS!==F.mv.i+F.seq*20){v.bfS=F.mv.i+F.seq*20;v.once(v.atkC,.55)}let rx=0,rz=0,sy=1,sw=1,dy=0;
 const u=F.poseU||0,jit=a=>{g.position.x+=(Math.random()-.5)*a;g.position.z+=(Math.random()-.5)*a};
 if(e.type==='king'){v.bfHead=v.bfHead||(v.root&&v.root.getObjectByName('head'));if(v.bfHead)v.bfHead.scale.setScalar(F.open>0?.001:1)}
 if(F.open>0){const down=Math.min(1,((F.openD||3)-F.open)*5,F.open*4),pant=Math.sin(t*9)*.04;
  switch(e.type){case'queen':rz=Math.PI*down;dy=e.r*U*1.5*down;break;case'lich':dy=-1.2*down;rz=.22*down;break;case'mush':rx=-1.35*down;dy=.7*down;break;case'sphinx':dy=-1.1*down;rx=.3*down;break;case'astral':dy=-1.1*down;sw=1-.15*down;sy=1-.15*down;break;case'colossus':rx=.6*down;dy=-.15*down;break;case'saint':rx=.55*down;dy=-.4*down;break;case'wyrm':rx=.5*down;dy=-.3*down;break;case'tempest':rx=.35*down;jit(.18);break;case'void':rz=.4*down+Math.sin(t*14)*.08;dy=-.5*down;break;default:rx=.38*down;dy=-.2*down}
  sy*=1+pant;rz+=Math.sin(t*3)*.07*down}
 else switch(F.pose){case'crouch':sy=1-.24*Math.min(1,u*2);sw=1+.12*Math.min(1,u*2);jit(.05);break;case'raise':dy=.45*u;rx=-.3*u;sy=1+.08*u;break;case'rear':rx=-.34*Math.min(1,u*1.6);dy=.2*u;break;
  case'side':rz=.34*Math.min(1,u*1.6);rx=-.12;g.rotation.y+=.7*Math.min(1,u*1.6);break;case'strike':rx=.42;sy=.94;break;case'slam':rx=.6;sy=.85;break;case'rush':rx=.34;break;case'air':dy=Math.sin(Math.PI*u)*3;rx=.3*(u-.4);break;
  case'stomp':dy=Math.sin(Math.PI*Math.min(1,u))*.9;sy=1+(u>.85?-.2:.06);break;case'fade':if(Math.floor(t*22)%3===0)dy=-40;sw=1-.35*u;break;case'charge':jit(.16*u);dy=.5*u;sw=sy=1+.14*u;break;
  case'inhale':sw=sy=1+.2*u;rx=-.2*u;break;case'breath':rx=.14;jit(.04);break;case'maw':sw=1+.16*Math.min(1,u*2);sy=1+.1*Math.min(1,u*2);jit(.07);break;case'curl':rx=-.22*u;sy=1-.1*u;break;case'shake':jit(.3*u);sy=1-.1*u;break}
 const big=F.champ?1.14:1,base=v.sz||1;g.rotation.x=rx;g.rotation.z=rz;g.scale.set(base*big*sw,base*big*sy,base*big*sw);g.position.y+=dy;v.bfp=1}
// Put a model back to plain when it is done for, or given to someone else.
function plain(v){if(!v.bfp)return;v.bfp=0;v.g.rotation.x=v.g.rotation.z=0;if(v.bfHead)v.bfHead.scale.setScalar(1)}
function frame(Rn,t,dt,views,env){covers(Rn,dt);
 if(Rn.bfDim){env.hemi.intensity*=.42;env.sun.intensity*=.35;env.RU.uAmb.value.multiplyScalar(.45);env.RU.uSun.value.multiplyScalar(.4);for(const q of env.torchL)q.l.intensity*=.3}
 const p=Rn.p;
 for(const e of Rn.ents){const F=e.bf;if(!F||e.hp<=0||e.spawn>0)continue;const v=views.get(e),h=v&&v.bfH?v.bfH:e.r*2*U,x=X(e.x),z=Z(e.y),c=e.d.col,mid=h*.5;
  if(F.open>0){// stars round its head, a gold weak spot and a gold ring
   for(let i=0;i<4;i++){const a=t*5+i*TAU/4;cube(x+Math.cos(a)*1.15,h+.35+Math.sin(a*2+t)*.14,z+Math.sin(a)*.85,.26,i%2?'#fff0a0':'#ffc820');halo(x+Math.cos(a)*1.15,h+.35,z+Math.sin(a)*.85,.8,'#ffd040',.45)}
   const beat=.5+.5*Math.sin(t*11);halo(x,mid,z+e.r*U*.8,1.5+beat*.7,'#ffd040',.75);halo(x,mid,z+e.r*U*.85,.6,'#ffffff',.8);ring(e.x,e.y,e.r+8+beat*3,'#ffd040',.95);ring(e.x,e.y,(e.r+22)*Math.max(.05,F.open/(F.openD||3)),'#fff0a0',.6,.1,1);glow(e.x,e.y,e.r*3,'#ffc020',.22);
   if(e.type==='king'){const sx=x+1.7,sz=z+.9;cube(sx,.34,sz,.62,'#e0d6c3');cube(sx-.14,.4,sz+.3,.16,'#20141c');cube(sx+.16,.4,sz+.3,.16,'#20141c');cube(sx,.74,sz,.3,'#e8b04a')}
   if(e.type==='lich')for(let i=0;i<8;i++){const a=i*TAU/8;cube(x+Math.cos(a)*e.r*U*1.3,.22,z+Math.sin(a)*e.r*U*1.1,.42,i%2?'#6a7488':'#4a5262')}
   if(e.type==='sphinx')for(let i=0;i<12;i++){const a=i*TAU/12;cube(x+Math.cos(a)*e.r*U*1.4,.14,z+Math.sin(a)*e.r*U*1.1,.45,i%2?'#d8b470':'#c29c58')}
   if(e.type==='tempest'&&Math.random()<.6)cube(x+Math.random()*2-1,Math.random()*h,z+Math.random()*1.4-.7,.14,'#8ff0ff')}
  else{// guarded: a pale shield turned toward the hero, brighter as blows glance off it
   const a=Math.atan2(p.y-e.y,p.x-e.x),al=(e.hitT>0?.75:.2+.06*Math.sin(t*3))*(F.crack?.55:1),col=F.champ?'#ffe0a0':'#a8d0ff';
   arc(e.x,e.y,e.r+9,a,col,al,.35,1);arc(e.x,e.y,e.r+8,a,col,al*.8,mid,1);arc(e.x,e.y,e.r+5,a,col,al*.55,h*.85,1);
   if(F.crack){arc(e.x,e.y,e.r+12,a+2.6,'#ff9a6a',.35,mid,1)}
   // a wind-up is told by the body: a light in the boss that quickens until the blow
   if(F.mv&&F.pose&&F.pose!=='strike'&&F.pose!=='air'){const u=F.poseU||0,fl=Math.sin(t*(10+u*26))>0?1:.45;halo(x,mid,z+.5,1.2+u*1.8,c,.55*fl);if(u>.55)halo(x,mid,z+.6,.5+u*.8,'#ffffff',.6*fl)}
   for(const w of e.wq||[])if(!w.red){const u=1-w.t/w.d;halo(x,mid,z+.5,1.1+u*1.8,c,.6*(Math.sin(t*(10+u*26))>0?1:.45));for(let i=0;i<5;i++){const q=i*TAU/5+t*6,rr=(1-u)*2.2+.5;cube(x+Math.cos(q)*rr,mid+Math.sin(q)*rr*.6,z+.6,.13,c)}}}
  if(F.line){const l=F.line;gline(e.x,e.y,e.x+Math.cos(l.a)*l.len,e.y+Math.sin(l.a)*l.len,e.r*U*1.2,'#ff3a2a',.2+.1*Math.sin(t*20))}
  if(F.nova){const u=F.poseU||0;ring(e.x,e.y,F.nova,'#ff3a2a',.9);disk(e.x,e.y,F.nova*u,'#ff3a2a',.2);halo(x,mid,z,2+u*5,'#fff0a0',.4+.4*u)}
  if(F.lob){const l=F.lob,u=(Rn.time-l.t)/l.d;if(u<0||u>1)F.lob=null;else{const gx=l.x0+(l.x-l.x0)*u,gy=l.y0+(l.y-l.y0)*u,ly=.8+Math.sin(Math.PI*u)*3.5;cube(X(gx),ly,Z(gy),.6,l.c||'#e0d6c3');if(!l.c){cube(X(gx)-.12,ly+.05,Z(gy)+.3,.16,'#20141c');cube(X(gx)+.14,ly+.05,Z(gy)+.3,.16,'#20141c')}}}
  if(F.champ){// a crown over its head, and a slow ring in its own colour
   const y=h+(F.open>0?.95:.5)+Math.sin(t*2.2)*.08;for(let i=0;i<10;i++){const a=i*TAU/10+t*.7,cx=x+Math.cos(a)*.62,cz=z+Math.sin(a)*.5;cube(cx,y,cz,.22,'#ffc830');if(i%2===0){cube(cx,y+.24,cz,.16,'#ffe070');cube(cx,y+.42,cz,.09,'#fff0a0')}}cube(x,y+.05,z+.52,.2,c);halo(x,y+.2,z,1.9,'#ffd040',.3);
   for(let i=0;i<8;i++){const a=-t*.8+i*TAU/8;cube(x+Math.cos(a)*(e.r+9)*U,.5+Math.sin(t*2+i)*.25,z+Math.sin(a)*(e.r+9)*U,.14,c)}ring(e.x,e.y,e.r+9,c,.45,.08,1)}}}
function clear(){for(const g of live.values())drop(g);live.clear();room=null}
return{clear,frame,pose,plain}}
