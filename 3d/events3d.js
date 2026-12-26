// 4.0 floor events and nightmares in 3D: the people and things of the events, the helpers, Glutton and Nanny Gloam.
// The rules live in ../index.html (block "4.0 FLOOR EVENTS AND NIGHTMARE").
import * as THREE from 'three';

export function makeEvents3({world,api,fx}){
const{X,Z,U,TAU,cube,disk,glow,halo,ring,shade}=fx;
const geo=new THREE.BoxGeometry(1,1,1),mats={};
const mat=(c,e=0)=>mats[c+e]||(mats[c+e]=new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:e,roughness:.6,metalness:.08,flatShading:true}));
const flat=c=>mats['f'+c]||(mats['f'+c]=new THREE.MeshBasicMaterial({color:c,toneMapped:false,fog:false}));
const box=(to,w,h,d,m,x,y,z,rx=0,ry=0,rz=0)=>{const q=new THREE.Mesh(geo,typeof m==='string'?mat(m,.16):m);q.scale.set(w,h,d);q.position.set(x,y,z);q.rotation.set(rx,ry,rz);q.frustumCulled=false;q.userData.fx=1;q.castShadow=true;to.add(q);return q};
const group=(to,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);to.add(g);return g};
const yaw=a=>Math.PI/2-a;
// one of each, built the first time it is needed and hidden whenever nothing asks for it
const made={};function get(k,make){let o=made[k];if(!o){o=made[k]=make();world.add(o)}o.visible=true;o.userData.seen=1;return o}

/* ---------- people ---------- */
function person(c){const g=new THREE.Group(),b=group(g),skin=c.skin||'#e0a878';
 for(const s of[-1,1]){const l=group(b,s*.2,.62,0);box(l,.26,.62,.3,c.pants||'#2e2a3a',0,-.31,0);box(l,.3,.16,.42,'#3a2618',0,-.56,.06);g.userData['leg'+(s>0?'R':'L')]=l}
 box(b,.82,.82,.48,c.shirt,0,1.03,0);box(b,.86,.14,.52,c.belt||'#5a3a1a',0,.72,0);
 const arms=[];for(const s of[-1,1]){const a=group(b,s*.54,1.36,0);box(a,.22,.66,.26,c.shirt,0,-.3,0);box(a,.2,.18,.22,skin,0,-.7,0);arms.push(a)}
 const head=group(b,0,1.86,0);box(head,.74,.68,.64,skin,0,0,0);box(head,.8,.22,.7,c.hair,0,.36,-.02);box(head,.8,.5,.16,c.hair,0,.08,-.3);
 for(const s of[-1,1]){box(head,.11,.13,.03,flat('#1a1014'),s*.17,.02,.33);box(head,.035,.035,.02,flat('#ffffff'),s*.15,.06,.35)}box(head,.24,.05,.03,flat('#5a2a22'),0,-.18,.33);
 Object.assign(g.userData,{b,head,arms});return g}
const bob=(o,t,sp=2.2,a=.03)=>{o.userData.b.position.y=Math.sin(t*sp)*a};
const look=(o,p,q)=>{o.rotation.y=yaw(Math.atan2(p.y-q.y,p.x-q.x))};
const walk=(o,t,on)=>{const a=on?Math.sin(t*11)*.6:0,u=o.userData;u.legL.rotation.x=a;u.legR.rotation.x=-a;u.arms[0].rotation.x=-a*.7;u.arms[1].rotation.x=a*.7};

function chestMesh(body,lid){const g=new THREE.Group(),b=group(g);box(b,1.25,.66,.86,body,0,.36,0);for(const s of[-1,1])box(b,.14,.7,.92,'#e8b04a',s*.46,.37,0);
 const top=group(b,0,.69,-.43);box(top,1.3,.34,.9,lid,0,.17,.45);for(const s of[-1,1])box(top,.14,.38,.94,'#e8b04a',s*.46,.18,.45);box(top,.26,.28,.1,'#e8b04a',0,.04,.92);
 for(const s of[-1,1]){box(top,.2,.14,.04,flat('#fff6d0'),s*.24,.2,.92);box(top,.07,.1,.02,flat('#2a0a20'),s*.24,.2,.945)}
 const teeth=[];for(let i=0;i<5;i++){teeth.push(box(top,.12,.18,.08,flat('#ffffff'),-.44+i*.22,-.06,.84));box(b,.12,.16,.08,flat('#ffffff'),-.44+i*.22,.76,.38)}
 const tongue=box(b,.4,.08,.6,flat('#e0406a'),0,.72,.3);g.userData={b,top,teeth,tongue};return g}

const MAKE={
 pim(){const g=person({shirt:'#3f7a3a',hair:'#663931',skin:'#e8b890'}),u=g.userData;box(u.head,.82,.3,.72,'#2e4a2a',0,.42,0);box(u.head,.8,.14,.06,flat('#20141a'),0,.02,.335);for(const s of[-1,1])box(u.head,.1,.08,.02,flat('#ffffff'),s*.17,.02,.37);box(u.legR,.34,.16,.36,'#e8e0d0',0,-.3,0);box(u.legR,.36,.07,.38,'#c23040',0,-.3,0);box(g,.55,.5,.45,'#9a6a34',.85,.25,.1);box(g,.3,.12,.26,'#c89a48',.85,.55,.1);return g},
 keys(){const g=new THREE.Group(),brute=person({shirt:'#8f563b',hair:'#1a1a1a',skin:'#c89060'}),clerk=person({shirt:'#4a5ac0',hair:'#cbdbfc'});brute.position.x=-.95;brute.scale.set(1.3,1.15,1.2);clerk.position.x=.95;clerk.scale.setScalar(.88);g.add(brute,clerk);box(clerk.userData.arms[1],.4,.55,.06,flat('#f4ecd8'),0,-.66,.2);for(const s of[-1,1])box(clerk.userData.head,.24,.2,.03,'#e8b04a',s*.17,.02,.345);
  const bar='#7a7688';for(let i=0;i<9;i++)box(g,.09,2.5,.09,bar,-2+i*.5,1.25,.72);for(const y of[.06,2.52])box(g,4.3,.16,.24,bar,0,y,.72);
  const key=group(g,0,3.15,.4);box(key,.16,.5,.08,flat('#ffd84a'),0,0,0);box(key,.4,.34,.08,flat('#ffd84a'),0,.34,0);box(key,.16,.1,.09,flat('#3a2a10'),0,.34,0);box(key,.22,.08,.08,flat('#ffd84a'),.12,-.2,0);g.userData={brute,clerk,key};return g},
 mudge(){const g=person({shirt:'#8a6a4a',hair:'#9a9aa8',pants:'#4a3a2a'}),u=g.userData;box(u.head,.84,.3,.74,'#9aa0ac',0,.44,0);box(u.head,1.02,.09,.9,'#c0c6d0',0,.3,0);box(u.head,.46,.14,.08,'#9a9aa8',0,-.14,.34);const barrel=group(g,1,0,-.15);box(barrel,.8,1.05,.8,'#8f563b',0,.52,0);box(barrel,.9,.1,.9,'#4a3a2a',0,.25,0);box(barrel,.9,.1,.9,'#4a3a2a',0,.82,0);return g},
 tilly(){const g=new THREE.Group(),kid=person({shirt:'#e86aa8',hair:'#8a4a20',pants:'#76428a'}),u=kid.userData;kid.scale.setScalar(.7);for(const s of[-1,1]){box(u.head,.22,.5,.24,'#8a4a20',s*.5,0,-.05);box(u.head,.26,.12,.28,flat('#ffe04a'),s*.5,.27,-.05)}box(u.b,1,.3,.62,'#e86aa8',0,.66,0);g.add(kid);g.userData={kid};return g},
 arena(){const g=person({shirt:'#a82a2a',hair:'#f0c040',belt:'#ffd84a',pants:'#1a1420'}),u=g.userData;box(u.head,.6,.3,.55,'#1a1420',0,.6,0);box(u.head,.9,.07,.8,'#1a1420',0,.47,0);box(u.head,.62,.08,.57,'#ffd84a',0,.52,0);
  const horn=group(u.arms[1],0,-.76,.1);box(horn,.16,.16,.4,'#e8b04a',0,0,.1);box(horn,.34,.34,.2,'#e8b04a',0,0,.38);
  const gong=group(g,-1.3,0,-.2);for(const s of[-1,1])box(gong,.12,1.8,.12,'#5a3a24',s*.6,.9,0);box(gong,1.4,.14,.14,'#5a3a24',0,1.84,0);box(gong,.82,.82,.1,mat('#e8b04a',.3),0,1.2,0);box(gong,.4,.4,.14,'#8a5a1a',0,1.2,0);return g},
 chest(){return chestMesh('#5a2a68','#8a3aa0')},
 bet(){const g=new THREE.Group(),w=person({shirt:'#2a6a7a',hair:'#e0e8ff'}),u=w.userData;w.position.z=-.55;box(u.head,.86,.14,.76,'#14101a',0,.48,0);box(u.head,.7,.36,.6,'#14101a',0,.66,0);box(u.head,.72,.09,.62,'#e0406a',0,.55,0);box(u.head,.3,.24,.03,'#e8b04a',.17,.02,.345);g.add(w);
  box(g,2.1,.14,.8,'#8a5432',0,.92,.2);box(g,2,.8,.14,'#4c2c1c',0,.45,.52);for(let i=0;i<4;i++)box(g,.22,.05,.32,flat(['#f4ecd8','#ffd84a','#7af0ff','#f4ecd8'][i]),-.7+i*.44,1.03,.24,0,i*.5);
  const sign=group(g,0,3.35,-.55);box(sign,1.5,.55,.1,'#3a2238',0,0,0);for(const s of[-1,1])box(sign,.3,.3,.05,flat('#7af0ff'),s*.45,0,.08,0,0,.78);box(sign,.24,.06,.05,flat('#ffd84a'),0,0,.08);g.userData={w};return g},
 glutwait(){return chestMesh('#3a6a20','#5a9a34')},
 gift(){const g=new THREE.Group(),b=group(g);box(b,.86,.66,.86,'#c8a070',0,.34,0);box(b,.9,.69,.2,flat('#d03428'),0,.35,0);box(b,.2,.69,.9,flat('#d03428'),0,.35,0);for(const s of[-1,1])box(b,.36,.18,.2,flat('#d03428'),s*.2,.78,0,0,0,s*.5);g.userData={b};return g},
 stall(){const g=new THREE.Group(),dad=person({shirt:'#d8a040',hair:'#663931',belt:'#8a4aa0'}),u=dad.userData;dad.position.z=-.6;box(u.head,.5,.14,.1,'#663931',0,-.12,.34);g.add(dad);box(g,3,.12,1,'#8a4aa0',0,.85,.25);for(const s of[-1,1])box(g,.12,.85,.9,'#4c2c1c',s*1.38,.42,.25);for(let i=0;i<3;i++){box(g,.6,.08,.6,'#e8b04a',-.9+i*.9,.95,.25);box(g,.24,.24,.24,flat(['#8a6cff','#e07a2a','#5fcde4'][i]),-.9+i*.9,1.25,.25,.7,.7)}g.userData={dad};return g}};

/* ---------- Glutton: a chest that bites ---------- */
function glut(Rn,e,t){const o=get('glut',()=>chestMesh('#3a6a20','#5a9a34')),u=o.userData,s=e.r/8.5,hop=e.spawn>0?0:Math.abs(Math.sin(e.t*7));
 o.position.set(X(e.x),hop*.45,Z(e.y));look(o,Rn.p,e);o.scale.setScalar(s*(e.spawn>0?1-e.spawn*.7:1));u.top.rotation.x=-(.25+.55*hop);u.tongue.position.z=.3+.25*hop;
 u.b.visible=!(e.hitT>0&&Math.floor(t*30)%2);shade(e.x,e.y,e.r*1.3);ring(e.x,e.y,e.r*1.7,'#a4d844',.6+.2*Math.sin(t*8));glow(e.x,e.y,e.r*3,'#a4d844',.3)}

/* ---------- Nanny Gloam ---------- */
function makeNanny(){const g=new THREE.Group(),b=group(g,0,.35,0),gown=mat('#5a4a8a',.22),gown2=mat('#44366c',.22),trim=mat('#d8d0f0',.3),skin=mat('#e4dcf0',.2),ink=flat('#120a20');
 // a long nightgown with a ragged hem, and no feet under it
 for(let i=0;i<6;i++)box(b,1.55-i*.17,.34,1.05-i*.11,i%2?gown:gown2,0,.3+i*.32,0);
 const hem=[];for(let i=0;i<7;i++)hem.push(box(b,.18,.34,.14,gown2,-.66+i*.22,.02,.36*(i%2?1:-1)));
 box(b,.66,.12,.5,trim,0,2.12,0);for(let i=0;i<3;i++)box(b,.09,.09,.05,mat('#ffcc40',.5),0,1.85-i*.28,.36+i*.05);
 const head=group(b,0,2.68,.05);box(head,.86,.92,.72,skin,0,0,0);
 // button eyes and a sewn-up smile
 const eyes=[];for(const s of[-1,1]){const e=group(head,s*.21,.08,.37);box(e,.29,.29,.04,ink,0,0,0);box(e,.21,.33,.035,ink,0,0,0);box(e,.33,.21,.035,ink,0,0,0);for(const k of[-1,1])box(e,.05,.05,.02,flat('#ffd040'),k*.05,k*.05,.03);eyes.push(e)}
 box(head,.56,.05,.03,ink,0,-.24,.37);for(let i=0;i<5;i++)box(head,.035,.18,.02,ink,-.22+i*.11,-.24,.385);for(const s of[-1,1])box(head,.14,.08,.02,mat('#e07aa8',.4),s*.32,-.12,.365);
 // the nightcap, drooping
 box(head,.98,.2,.84,trim,0,.5,0);box(head,.8,.34,.66,gown,.04,.74,0);const cap=group(head,.3,.84,0);box(cap,.66,.3,.46,gown,.26,0,0,0,0,-.35);const tip=group(cap,.56,-.14,0);box(tip,.5,.2,.3,gown2,.18,-.08,0,0,0,-.9);const pom=box(tip,.26,.26,.26,mat('#ffd84a',.5),.34,-.42,0);
 // two very long arms
 const arms=[];for(const s of[-1,1]){const a=group(b,s*.5,1.95,0);box(a,.2,.9,.22,gown,s*.14,-.38,0,0,0,s*.3);box(a,.15,.8,.17,skin,s*.34,-1.08,.12,-.3,0,s*.1);const h=group(a,s*.4,-1.5,.26);for(let i=-1;i<=1;i++)box(h,.05,.34,.06,skin,i*.08,-.14,0,0,0,i*.25);arms.push(a)}
 const needle=group(arms[1],.42,-1.55,.3);box(needle,.09,.09,2,mat('#e8f4ff',.5),0,0,.5);box(needle,.16,.05,.34,mat('#e8f4ff',.5),0,0,-.42);box(needle,.02,.7,.02,flat('#e0406a'),0,-.32,-.42,.3);
 g.userData={b,head,cap,pom,arms,eyes,hem,needle};return g}
function nanny(Rn,e,t){const o=get('nanny',makeNanny),u=o.userData,out=e.spawn>0?Math.max(.05,1-e.spawn*1.4):1,dark=!!Rn.lightsOut;
 o.position.set(X(e.x),Math.sin(t*2.4)*.14,Z(e.y));o.rotation.y=yaw(e.face);o.scale.set(1.08*out,1.08*(2-out),1.08*out);
 u.head.rotation.z=Math.sin(t*1.3)*.22;u.cap.rotation.z=Math.sin(t*3)*.12;u.hem.forEach((m,i)=>{m.position.y=.02+Math.sin(t*5+i*1.7)*.09});
 const lunge=e.lunge>0,cast=e.cast>0;u.arms[1].rotation.x=lunge?-1.55:cast?-2.6:Math.sin(t*2)*.14-.1;u.arms[0].rotation.x=cast?-2.6:lunge?.5:Math.sin(t*2+2)*.14;u.b.rotation.x=lunge?.28:0;
 u.eyes.forEach((m,i)=>{m.scale.setScalar(cast||dark?1.2+.12*Math.sin(t*12+i):1)});u.b.visible=!(e.hitT>0&&Math.floor(t*30)%2);
 shade(e.x,e.y,15);ring(e.x,e.y,20,'#b9a4ff',.55+.2*Math.sin(t*4));glow(e.x,e.y,46,'#7a5ae0',dark?.75:.38);halo(X(e.x),3,Z(e.y)+.5,dark?3.4:2,'#ffd040',dark?.5:.22);
 for(let i=0;i<6;i++){const q=(t*.5+i/6)%1;cube(X(e.x)+Math.sin(i*2.4+t)*1.1,.2+q*2.6,Z(e.y)+Math.cos(i*1.7+t*.7)*1,.13*(1-q)+.03,'#8a6ae0')}}
// the sign that she is coming: a shadow that grows, and then eyes in it
function coming(a,t){const u=Math.max(0,Math.min(1,1-a.wt/api.NAN.warn)),[x,y]=a.spot;disk(x,y,4+u*14,'#06030e',.85,.085);ring(x,y,7+u*17+Math.sin(t*14),'#b9a4ff',.55+.35*u);glow(x,y,14+u*26,'#6a4ae0',.5*u);
 for(let i=0;i<7;i++){const q=(t*1.4+i/7)%1,an=i*TAU/7+t;cube(X(x)+Math.cos(an)*(1.5*(1-q)),.15+q*1.6*u,Z(y)+Math.sin(an)*(1.2*(1-q)),.14,'#3a2a6a')}
 if(u>.45)for(const s of[-1,1]){cube(X(x)+s*.28,.3,Z(y),.17,'#ffd040');halo(X(x)+s*.28,.3,Z(y),.9,'#ffd040',.5)}}

function prop(Rn,q,t){const k=q.id==='glut'?'glutwait':q.id;if(!MAKE[k]||q.st==='done'&&q.id!=='arena'&&q.id!=='bet'||q.id==='glut'&&q.st!=='wait')return;
 const o=get(k,MAKE[k]),u=o.userData,p=Rn.p,near=Math.hypot(p.x-q.x,p.y-q.y)<60;o.position.set(X(q.x),0,Z(q.y));o.rotation.y=0;
 const col=(api.FE[q.id]||api.FE_EXTRA[q.id]).col;
 if(k==='pim'){look(o,p,q);bob(o,t,1.6,.02);u.b.rotation.z=.12;u.arms[0].rotation.x=near?-.9:0}
 else if(k==='keys'){bob(u.brute,t,1.4,.04);bob(u.clerk,t,4,.02);u.brute.userData.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.9+Math.sin(t*3)*.2));u.clerk.userData.arms[1].rotation.x=-1.2+Math.sin(t*2)*.1;u.key.position.y=3.15+Math.sin(t*2.6)*.12;u.key.rotation.y=t*1.4;halo(X(q.x),3.15,Z(q.y)+.4,1.8,'#ffd84a',.45)}
 else if(k==='tilly'){look(u.kid,p,q);bob(u.kid,t,3.4,.05);u.kid.userData.arms[1].rotation.z=near?2.5+Math.sin(t*9)*.35:0}
 else if(k==='mudge'){bob(o,t,2,.025);o.rotation.y=Math.sin(t*1.9)*.35;u.arms[0].rotation.x=-.5}
 else if(k==='arena'){bob(o,t,4,.05);o.rotation.y=Math.sin(t*.9)*.3;u.arms[1].rotation.x=-1.6+Math.sin(t*5)*.2;u.arms[0].rotation.x=Math.sin(t*3)*.5}
 else if(k==='chest'){const hop=Math.max(0,Math.sin(t*4))*(Math.sin(t*.8)>.2?.25:0);o.position.y=hop;u.top.rotation.x=-.12-Math.max(0,Math.sin(t*3))*.3;halo(X(q.x),.9,Z(q.y),2.8,'#c43a8a',.35)}
 else if(k==='glutwait'){o.scale.setScalar(1.25);u.top.rotation.x=-.45-.15*Math.sin(t*5);const d=(t*1.3)%1;cube(X(q.x)+.2,1-d*.9,Z(q.y)+.7,.12,'#8fd0ff')}
 else if(k==='bet'){bob(u.w,t,2,.03);u.w.userData.arms[1].rotation.x=-1+Math.sin(t*6)*.12}
 else if(k==='gift'){u.b.rotation.y=Math.sin(t*1.5)*.3;o.position.y=Math.abs(Math.sin(t*2.5))*.18}
 else if(k==='stall'){bob(u.dad,t,2.4,.035);u.dad.userData.arms[0].rotation.z=-2.2-Math.sin(t*6)*.25}
 shade(q.x,q.y,k==='keys'?22:12);
 if(q.st!=='fight'){ring(q.x,q.y,k==='keys'?28:18,col,near?.8:.45+.15*Math.sin(t*3),.07,1);glow(q.x,q.y,36,col,.3);cube(X(q.x),(k==='keys'?3.95:k==='bet'?4.1:k==='chest'||k==='gift'||k==='glutwait'?2.1:3.2)+Math.sin(t*3)*.12,Z(q.y),.24,col)}}

function frame(Rn,t,dt){for(const k in made)made[k].userData.seen=0;
 const q=Rn.room.fe,p=Rn.p;if(q){const k=q.id==='glut'?'glutwait':q.id;if(made[k])made[k].scale.setScalar(1);prop(Rn,q,t)}
 let al=0;for(const a of Rn.allies){if(a.k==='tilly'){const o=get('follow',MAKE.tilly),u=o.userData;o.position.set(X(a.x),0,Z(a.y));u.kid.rotation.y=yaw(a.walk>0?a.face:Math.atan2(p.y-a.y,p.x-a.x));walk(u.kid,t,a.walk>0);shade(a.x,a.y,4.5);ring(a.x,a.y,6,'#ff9ac0',.45,.08,1)}
  else if(a.k==='pal'){const big=a.who==='bront',o=get('pal'+a.who,()=>{const m=person(big?{shirt:'#8f563b',hair:'#1a1a1a',skin:'#c89060'}:{shirt:'#3f7a3a',hair:'#663931',skin:'#e8b890'}),u=m.userData;if(big){box(u.arms[1],.34,1,.34,'#8a8692',0,-1,.2,-.5);m.scale.set(1.3,1.18,1.2)}else{box(u.head,.82,.3,.72,'#2e4a2a',0,.42,0);box(u.arms[1],.09,.6,.12,mat('#e8f4ff',.4),0,-.9,.18,-.4)}return m});
   o.position.set(X(a.x),0,Z(a.y));o.rotation.y=yaw(a.face||0);walk(o,t,a.walk>0);if(a.bite>0)o.userData.arms[1].rotation.x=-2.2+a.bite*9;shade(a.x,a.y,big?9:6);ring(a.x,a.y,big?11:8,'#8ae0a8',.7,.08,1);al++}}
 for(const e of Rn.ents){if(e.hp<=0)continue;
  if(e.nanny){if(Rn.lb&&e===Rn.lb.e)continue;nanny(Rn,e,t)}else if(e.fe==='glut')glut(Rn,e,t);
  if(e.tollT>0){ring(e.x,e.y,e.r*1.6,'#ff3a3a',.7+.2*Math.sin(t*16));glow(e.x,e.y,e.r*2.6,'#ff2a2a',.35)}
  if(e.amb){ring(e.x,e.y,e.r*1.5,'#ff7a5a',.55,.08,1)}}
 const a=Rn.nan;if(a){if(a.st==='warn')coming(a,t);
  // in the last fight she stands over the only way down
  if(a.st==='final'){const x=Rn.room.w?Rn.room.w*8:152,y=104;disk(x,y,22,'#04020a',.8,.05);ring(x,y,23,'#b9a4ff',.5+.2*Math.sin(t*2));ring(x,y,16,'#6a4ae0',.4,.09,1)}}
 // the chest rides on your back, and grumbles
 if(Rn.cc){const o=get('carry',()=>chestMesh('#5a2a68','#8a3aa0')),u=o.userData,f=p.face||0;o.scale.setScalar(.62);o.position.set(X(p.x)-Math.cos(f)*.45,1.75+Math.abs(Math.sin((p.walk||0)*9))*.1,Z(p.y)-Math.sin(f)*.45);o.rotation.y=yaw(f);u.top.rotation.x=-Math.max(0,Math.sin(t*2.2))*.25;halo(o.position.x,2.3,o.position.z,1.8,'#c43a8a',.3)}
 for(const k in made)if(!made[k].userData.seen)made[k].visible=false}
return{frame,hide(){for(const k in made)made[k].visible=false}}}
