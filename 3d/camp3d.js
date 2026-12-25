// The camp you walk around in. The ground, forest, ruin and every building are plain coloured boxes merged into a
// handful of meshes (a building is only rebuilt when it changes), and all the people share one instanced box.
// No textures, no extra lights, nothing to download.
import * as THREE from 'three';

export function makeCamp(k){
const{world,U,X,Z,api,cube,halo,glow,shade,ring,parts,creMat,model}=k;
const{CB,CFIRE,CBOUNDS}=api,TAU=Math.PI*2;
const root=new THREE.Group();root.visible=false;world.add(root);
const litM=new THREE.MeshLambertMaterial({vertexColors:true}),glowM=new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false}),stoneStatueM=new THREE.MeshLambertMaterial({color:'#9a948c',flatShading:true});

/* ---------- a tiny box builder ---------- */
const unit=new THREE.BoxGeometry(1,1,1),UP=unit.attributes.position.array,UN=unit.attributes.normal.array,UI=unit.index.array;
const o3=new THREE.Object3D(),v3=new THREE.Vector3(),n3=new THREE.Matrix3(),C=new THREE.Color();
let seed=1;const rand=()=>(seed=seed*16807%2147483647)/2147483647;
function builder(){const set=()=>({p:[],n:[],c:[],i:[]}),lit=set(),lamp=set();let dim=1,broken=false;
 const push=(S,color,k)=>{o3.updateMatrix();n3.getNormalMatrix(o3.matrix);const base=S.p.length/3;C.set(color).multiplyScalar(k);
  for(let j=0;j<24;j++){v3.fromArray(UP,j*3).applyMatrix4(o3.matrix);S.p.push(v3.x,v3.y,v3.z);v3.fromArray(UN,j*3).applyMatrix3(n3).normalize();S.n.push(v3.x,v3.y,v3.z);S.c.push(C.r,C.g,C.b)}
  for(const q of UI)S.i.push(base+q)};
 const place=(x,y,z,w,h,d,rx,ry,rz)=>{o3.position.set(x,y,z);o3.rotation.set(rx,ry,rz);o3.scale.set(w,h,d)};
 return{
  // box by its centre; jitter gives the blocky hand-laid look
  box(x,y,z,w,h,d,c,ry=0,rx=0,rz=0){let j=.9+rand()*.2;if(broken&&rand()<.4){j*=.45;rz+=(rand()-.5)*.22}place(x,y,z,w,h,d,rx,ry,rz);push(lit,c,j*dim)},
  // a box standing on y
  up(x,y,z,w,h,d,c,ry=0){this.box(x,y+h/2,z,w,h,d,c,ry)},
  glow(x,y,z,w,h,d,c,ry=0){place(x,y,z,w,h,d,0,ry,0);push(lamp,broken?'#241a14':c,1)},
  quad(x0,z0,x1,z1,y,c){const base=lit.p.length/3;C.set(c);for(const[x,z]of[[x0,z0],[x1,z0],[x1,z1],[x0,z1]]){lit.p.push(x,y,z);lit.n.push(0,1,0);lit.c.push(C.r,C.g,C.b)}lit.i.push(base,base+2,base+1,base,base+3,base+2)},
  damage(v){broken=v;dim=v?.72:1},
  mesh(cast=true){const g=new THREE.Group();for(const[S,m]of[[lit,litM],[lamp,glowM]]){if(!S.p.length)continue;const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(S.p,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(S.n,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(S.c,3));geo.setIndex(S.i);geo.computeBoundingSphere();const me=new THREE.Mesh(geo,m);me.castShadow=cast&&m===litM;me.receiveShadow=m===litM;g.add(me)}return g}}}
const drop=g=>{if(!g)return;g.removeFromParent();g.traverse(o=>{if(o.isMesh&&o.geometry&&!o.userData.shared)o.geometry.dispose()})};

/* ---------- the ground, the forest and the ruin (built once) ---------- */
const cdoor=id=>{const o=CB[id];return[o.x,Math.min(CBOUNDS[3],o.y+o.h/2+11)]};
const segD=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(px-ax-dx*t,py-ay-dy*t)};
function land(){seed=7;const B=builder(),S=8,doors=Object.keys(CB).map(cdoor);
 for(let y=-200;y<400;y+=S)for(let x=-264;x<568;x+=S){const cx=x+S/2,cy=y+S/2,d=Math.hypot(cx-CFIRE[0],(cy-CFIRE[1])*1.15)+(rand()-.5)*14;let c;
  let path=1e9;for(const[dx,dy]of doors)path=Math.min(path,segD(cx,cy,CFIRE[0],CFIRE[1],dx,dy));
  const out=Math.max(CBOUNDS[0]-cx,cx-CBOUNDS[2],CBOUNDS[1]-cy,cy-CBOUNDS[3])+(rand()-.5)*22,inside=out<4;
  if(d<52)c=['#5e4c3a','#594838','#63503d'][rand()*3|0];else if(path<7+rand()*4)c=['#4e4432','#4a4030','#514634'][rand()*3|0];else if(inside)c=['#38492a','#354528','#3b4c2b','#36472a'][rand()*4|0];else c=out<26?['#2c3b24','#2a3823','#2f3e26'][rand()*3|0]:['#243220','#22301f','#263422'][rand()*3|0];// the grass thins out into the forest
  C.set(c);B.quad(x*U-152*U,y*U-104*U,(x+S)*U-152*U,(y+S)*U-104*U,0,c)}
 // tufts, pebbles and a few flowers
 for(let i=0;i<520;i++){const x=CBOUNDS[0]+rand()*(CBOUNDS[2]-CBOUNDS[0]),y=CBOUNDS[1]+rand()*(CBOUNDS[3]-CBOUNDS[1]);if(Math.hypot(x-CFIRE[0],y-CFIRE[1])<56)continue;const r=rand();
  if(r<.7)B.up(X(x),0,Z(y),.09,.12+rand()*.18,.09,rand()<.5?'#4e6a34':'#5c7a3a',rand()*3);else if(r<.94)B.up(X(x),0,Z(y),.18+rand()*.2,.08,.18+rand()*.2,'#6a6660',rand()*3);else{B.up(X(x),0,Z(y),.05,.2,.05,'#4e6a34');B.box(X(x),.24,Z(y),.13,.09,.13,['#e8d060','#d87a8a','#c8d4ff'][rand()*3|0])}}
 root.add(B.mesh(false));
 // forest: two rings of blocky pines; the ones toward the camera are short so they never hide you
 const F=builder(),tree=(x,y,h)=>{const wx=X(x),wz=Z(y),a=rand()*1.5,g=['#1c3424','#213b28','#18301f','#264028'][rand()*4|0];F.up(wx,0,wz,.34,h*.35,.34,'#3a2a1c',a);for(let i=0;i<4;i++){const w=h*(.62-i*.13);F.up(wx,h*(.22+i*.2),wz,w,h*.2,w,g,a+i*.5)}};
 for(let ring_=0;ring_<3;ring_++){const off=16+ring_*26;for(let x=CBOUNDS[0]-off-40;x<=CBOUNDS[2]+off+40;x+=21){const n=x+rand()*12-6;if(!(Math.abs(n-152)<58&&ring_<1))tree(n,CBOUNDS[1]-off-rand()*9,4+rand()*2.4);tree(x+rand()*12-6,CBOUNDS[3]+off+26+rand()*9,1.3+rand()*1.1)}
  for(let y=CBOUNDS[1]-off;y<=CBOUNDS[3]+off+30;y+=21){const h=3+rand()*2.2;tree(CBOUNDS[0]-off-rand()*9,y+rand()*12-6,h);tree(CBOUNDS[2]+off+rand()*9,y+rand()*12-6,h)}}
 root.add(F.mesh(false));
 // the ruin at the dungeon's mouth
 const R=builder(),g=CB.gate,gx=X(g.x),gz=Z(g.y),st=['#6a646e','#5c5760','#746d76','#544f58'],s=()=>st[rand()*4|0];
 for(const q of[-1,1]){for(let i=0;i<6;i++)R.up(gx+q*2.5,i*.62,gz,1.25-(i%2)*.1,.6,1.3,s(),(rand()-.5)*.12);R.up(gx+q*2.5,3.72,gz,1.6,.35,1.6,'#7e7782')
  for(let j=0;j<8;j++){const wx=gx+q*(3.8+j*.95),h=Math.max(1,4-j*.45+(rand()-.5));for(let i=0;i<h;i++)R.up(wx+(i%2)*.2,i*.55,gz-.5,.92,.53,.7,s())}
  R.up(gx+q*3.6,0,gz+1.5,.3,1.1,.3,'#3a3438');R.up(gx+q*3.6,1.1,gz+1.5,.75,.3,.75,'#4a4248')}
 for(let i=0;i<5;i++)R.box(gx-2+i,4.35+(i===2?.18:0),gz,1.02,.62,1.2,s(),0,0,(rand()-.5)*.08);R.box(gx-1.7,4.95,gz,.9,.5,1,s(),.3);R.box(gx+.9,4.9,gz,.6,.4,.8,s(),-.2)
 R.glow(gx,1.7,gz-.35,3.9,3.4,.1,'#06040a');for(let i=0;i<4;i++)R.up(gx,0,gz+.95-i*.34,3.6-i*.22,.3-i*.07,.34,'#3c3742');
 R.glow(gx-.55,1.9,gz-.27,.12,.1,.02,'#7a3aaa');R.glow(gx+.35,1.9,gz-.27,.12,.1,.02,'#7a3aaa');
 for(let i=0;i<26;i++){const x=gx+(rand()<.5?-1:1)*(2.6+rand()*6),z=gz+.5+rand()*1.6,w=.2+rand()*.45;R.up(x,0,z,w,w*.6,w,s(),rand()*3)}
 root.add(R.mesh());
 // the fire pit, log benches, a couple of bedrolls and spare tents for flavour
 const D=builder(),fx=X(CFIRE[0]),fz=Z(CFIRE[1]);
 for(let i=0;i<12;i++){const a=i*TAU/12;D.up(fx+Math.cos(a)*1.05,0,fz+Math.sin(a)*1.05,.42,.3+rand()*.12,.36,'#7a747c',-a)}
 for(let i=0;i<4;i++)D.box(fx,.28+i*.04,fz,1.5,.22,.24,'#4a3020',i*.8,0,.1);D.glow(fx,.12,fz,.9,.14,.9,'#c0481a',.6);
 for(const[dx,dz,a]of[[-2.9,.6,1.35],[2.9,.5,-1.35],[.2,-2.7,0]]){D.box(fx+dx,.28,fz+dz,2,.5,.52,'#5a3c24',a);D.box(fx+dx,.55,fz+dz,1.85,.08,.36,'#7a5634',a)}
 const bed=(x,y,c,a)=>{D.box(X(x),.1,Z(y),1.6,.16,.8,c,a);D.box(X(x)-Math.cos(a)*.62,.24,Z(y)+Math.sin(a)*.62,.4,.2,.7,'#c8b89a',a)};bed(96,150,'#7a3a3a',.5);bed(212,152,'#3a5a7a',-.6);
 firePit=D.mesh();root.add(firePit);}
const tentAt=(B,x,z,w,d,h,c,c2)=>{const a=Math.atan2(h,w/2),L=Math.hypot(h,w/2);for(const q of[-1,1])B.box(x+q*w/4,h/2,z,L,.12,d,q<0?c:c2,0,0,-q*a);
 B.box(x,h+.06,z,.18,.14,d+.2,'#3a2a1c');B.glow(x,h*.28,z+d/2-.14,w*.3,h*.56,.04,'#140e0a');for(const q of[-1,1])B.up(x+q*w/2,0,z+d/2,.1,.4,.1,'#4a3422')};

/* ---------- building blocks ---------- */
const barrel=(B,x,z,s=1)=>{B.up(x,0,z,.52*s,.7*s,.52*s,'#7a4e2a');B.box(x,.2*s,z,.56*s,.08,.56*s,'#3a3438');B.box(x,.52*s,z,.56*s,.08,.56*s,'#3a3438')};
const crate=(B,x,z,s=.55,y=0)=>{B.up(x,y,z,s,s,s,'#8f6a3a');B.box(x,y+s/2,z+s/2,s*.9,.07,.03,'#5a3a20');B.box(x,y+s/2,z+s/2,.07,s*.9,.03,'#5a3a20')};
const post=(B,x,z,h,c='#4a3422')=>B.up(x,0,z,.16,h,.16,c);
const banner=(B,x,z,c,h=2.4)=>{post(B,x,z,h);B.box(x+.36,h-.48,z,.62,.82,.07,c);B.box(x+.36,h-.48,z+.05,.2,.2,.03,'#f1e4c6')};
const lantern=(B,x,z,c='#ffd060',h=1.5)=>{post(B,x,z,h);B.glow(x,h+.14,z,.24,.28,.24,c);B.box(x,h+.34,z,.36,.1,.36,'#3a3438')};
const sack=(B,x,z)=>{B.up(x,0,z,.55,.42,.45,'#b8a070',.3);B.up(x+.05,.4,z,.28,.18,.24,'#a08858',.5)};
const bench=(B,x,z,a=0)=>{B.box(x,.42,z,1.3,.12,.4,'#7a5230',a);for(const q of[-1,1])B.box(x+q*Math.cos(a)*.5,.2,z-q*Math.sin(a)*.5,.12,.4,.34,'#4a3422',a)};
const candles=(B,x,z)=>{for(let i=0;i<5;i++){const a=i*2.4,h=.18+(i%3)*.1;B.up(x+Math.cos(a)*.22,0,z+Math.sin(a)*.18,.09,h,.09,'#e8e0c8');B.glow(x+Math.cos(a)*.22,h+.07,z+Math.sin(a)*.18,.07,.1,.07,'#ffc040')}};
const books=(B,x,z)=>{B.up(x,0,z,.8,.5,.55,'#5a3c24');const c=['#a83a3a','#3a6a9a','#4a7a3a','#a8842a'];for(let i=0;i<4;i++)B.box(x-.24+(i%2)*.04,.56+i*.11,z,.46,.1,.34,c[i],(i%2)*.3)};
const rack=(B,x,z)=>{for(const q of[-1,1])post(B,x+q*.6,z,1.2);B.box(x,1.1,z,1.4,.1,.1,'#4a3422');for(let i=0;i<3;i++){B.box(x-.38+i*.38,.72,z+.08,.08,.95,.06,'#c8d0d8',0,0,(i-1)*.12);B.box(x-.38+i*.38,.3,z+.08,.22,.07,.08,'#8a6a2a',0,0,(i-1)*.12)}};
const brazier=(B,x,z)=>{B.up(x,0,z,.2,.7,.2,'#3a3438');B.up(x,.7,z,.55,.2,.55,'#4a4248');B.glow(x,.98,z,.3,.2,.3,'#ff8a2a');B.glow(x,1.14,z,.16,.18,.16,'#ffd060',.7)};
const plant=(B,x,z)=>{B.up(x,0,z,.42,.34,.42,'#9a5a3a');for(let i=0;i<5;i++)B.box(x+Math.cos(i*1.3)*.18,.5+(i%2)*.16,z+Math.sin(i*1.3)*.18,.26,.26,.26,i%2?'#4e8a3a':'#6aa84a',i)};
const skulls=(B,x,z)=>{post(B,x,z,1.1);B.box(x,1.25,z,.4,.34,.34,'#e8e0c8');B.box(x-.09,1.28,z+.18,.09,.09,.03,'#1a1210');B.box(x+.09,1.28,z+.18,.09,.09,.03,'#1a1210');for(const q of[-1,1])B.box(x+q*.3,1.44,z,.1,.36,.1,'#d8cca8',0,0,-q*.6)};
const PROP={barrel,crate:(B,x,z)=>{crate(B,x,z);crate(B,x+.5,z+.1,.42);crate(B,x+.1,z,.4,.55)},red:(B,x,z)=>banner(B,x,z,'#b83a2a'),blue:(B,x,z)=>banner(B,x,z,'#3a5aa8'),green:(B,x,z)=>banner(B,x,z,'#3f7a3a'),gold:(B,x,z)=>banner(B,x,z,'#c89a30'),violet:(B,x,z)=>banner(B,x,z,'#6a4aa0'),
 lantern,cyan:(B,x,z)=>lantern(B,x,z,'#7ae0ff'),sack,bench,candles,books,rack,brazier,plant,skulls};
// what each choice adds beside the door, per level
const PROPS={tavern:[['barrel','bench'],['sack','red'],['lantern','crate'],['gold','brazier']],forge:[['crate','barrel'],['rack','brazier'],['red','blue'],['gold','lantern']],
 post:[['sack','crate'],['green','lantern'],['barrel','blue'],['gold','violet']],yard:[['rack','barrel'],['red','skulls'],['bench','brazier'],['gold','blue']],
 pen:[['sack','barrel'],['plant','lantern'],['crate','bench'],['green','gold']],trophy:[['skulls','candles'],['red','violet'],['brazier','cyan'],['gold','plant']],
 altar:[['candles','plant'],['cyan','brazier'],['violet','blue'],['gold','skulls']],study:[['books','crate'],['cyan','plant'],['blue','violet'],['gold','candles']]};
const ROOF={tavern:['#a8442a','#8f3822'],forge:['#6a3a30','#5a2e28'],post:['#3a6a48','#305a3c'],yard:['#7a5a3a','#6a4c30'],pen:['#8f6a34','#7c5a2a'],trophy:['#8a7434','#766228'],altar:['#5c4890','#4c3a7a'],study:['#356084','#2c5070']};
// a small house: walls, door, lit windows and a two-slope roof. l = level 1..4
function house(B,x,z,w,d,l,roof,wall,open){const h=1.25+l*.28,stone='#6c666c';
 if(l>=2)B.up(x,0,z,w+.2,.35,d+.2,stone);
 if(open){for(const q of[-1,1])for(const r of[-1,1])post(B,x+q*(w/2-.12),z+r*(d/2-.12),h);B.up(x,0,z-d/2+.12,w,h*.8,.24,wall)}
 else{B.up(x,0,z,w,h,d,wall);for(const q of[-1,1])for(const r of[-1,1])B.up(x+q*w/2,0,z+r*d/2,.22,h,.22,'#3e2c1e');B.box(x,h-.08,z+d/2+.02,w,.14,.06,'#3e2c1e');
  B.glow(x,.58,z+d/2+.04,.66,1.16,.04,'#1a100a');B.box(x,1.22,z+d/2+.08,.86,.14,.12,'#3e2c1e');
  for(const q of[-1,1])if(w>2.6){B.glow(x+q*w*.3,.95,z+d/2+.04,.46,.46,.04,'#ffc860');B.box(x+q*w*.3,.95,z+d/2+.07,.07,.5,.03,'#3e2c1e');B.box(x+q*w*.3,.95,z+d/2+.07,.5,.07,.03,'#3e2c1e')}}
 const rise=.75+l*.12,half=d/2+.34,a=Math.atan2(rise,half),len=Math.hypot(rise,half);
 for(const q of[-1,1])B.box(x,h+rise/2,z+q*half/2,w+.5,.17,len,q>0?roof[0]:roof[1],0,q*a,0);
 for(let i=0;i<3;i++){const f=1-(i+.5)/3;for(const q of[-1,1])B.box(x+q*(w/2-.06),h+rise*(i+.5)/3,z,.12,rise/3,d*f,wall)}
 B.box(x,h+rise+.08,z,w+.6,.16,.22,'#3e2c1e');
 if(l>=3){B.up(x-w*.28,h+.1,z-d*.2,.46,rise+.55,.46,stone);B.box(x-w*.28,h+rise+.7,z-d*.2,.58,.14,.58,'#4a4248')}
 if(l>=4){for(const q of[-1,1]){B.up(x+q*(w/2+.2),h+rise,z,.08,.9,.08,'#3e2c1e');B.box(x+q*(w/2+.2)+.28,h+rise+.72,z,.5,.34,.05,'#f0c040')}B.box(x,h+rise+.22,z,w*.7,.12,.12,'#f0c040')}
 return h+rise}
const fence=(B,x0,z0,x1,z1,h=.7,gap=0)=>{const side=(ax,az,bx,bz,front)=>{const n=Math.max(2,Math.round(Math.hypot(bx-ax,bz-az)/.9));for(let i=0;i<=n;i++){const u=i/n,x=ax+(bx-ax)*u,z=az+(bz-az)*u;if(front&&gap&&Math.abs(u-.5)<.22)continue;post(B,x,z,h+.12,'#5a3e26');if(i<n&&!(front&&gap&&Math.abs((i+.5)/n-.5)<.25)){const mx=ax+(bx-ax)*(i+.5)/n,mz=az+(bz-az)*(i+.5)/n,L=Math.hypot(bx-ax,bz-az)/n,a=Math.atan2(-(bz-az),bx-ax);B.box(mx,h*.55,mz,L,.1,.08,'#7a5634',a);B.box(mx,h*.92,mz,L,.1,.08,'#7a5634',a)}}};side(x0,z0,x1,z0);side(x0,z0,x0,z1);side(x1,z0,x1,z1);side(x0,z1,x1,z1,true)};
const dummyShape=(B,x,z,c='#c8a060')=>{B.up(x,0,z,.2,1.1,.2,'#5a3e26');B.up(x,.95,z,.7,.7,.4,c);B.box(x,1.45,z,1.2,.14,.14,'#7a5634');B.up(x,1.68,z,.45,.45,.4,c);B.box(x,1.32,z+.22,.3,.3,.04,'#b83a2a');B.box(x,1.32,z+.25,.12,.12,.03,'#f1e4c6')};

function plot(B,w,d,here){if(here){for(const q of[-1,1])for(const r of[-1,1])post(B,q*w/2,r*d/2,.55,'#8a6a42');for(const q of[-1,1]){B.box(q*w/2,.45,0,.05,.05,d,'#c8b080');B.box(0,.45,q*d/2,w,.05,.05,'#c8b080')}
   for(let i=0;i<3;i++)B.up(-w*.18+i*.12,i*.12,-d*.1+(i%2)*.1,1.3,.12,.2,'#8f6a3a',.2*i);crate(B,w*.24,d*.1);post(B,0,d/2+.25,.8);B.box(0,.86,d/2+.25,.8,.42,.08,'#a8824a')}
 else{for(let i=0;i<9;i++)B.up((rand()-.5)*w,0,(rand()-.5)*d,.3+rand()*.5,.14+rand()*.2,.3+rand()*.4,'#4a4650',rand()*3);B.up(w*.2,0,-d*.2,.45,.5,.45,'#3a2a1c')}}

const MK={
 gate(){},  // the ruin is part of the land
 tavern(B,w,d,l){house(B,0,-.1,w*.86,d*.78,l,ROOF.tavern,'#c8a878');const fz=d*.29;
  post(B,-w*.36,fz+.6,1.9);B.box(-w*.36+.36,1.75,fz+.6,.7,.1,.1,'#3e2c1e');B.box(-w*.36+.48,1.38,fz+.6,.52,.56,.1,'#8f6a3a');B.glow(-w*.36+.46,1.38,fz+.67,.2,.28,.03,'#ffd060');
  if(l>=2){bench(B,w*.34,fz+.75);barrel(B,w*.46,fz+.1)}if(l>=3){B.up(w*.3,1.9,-.1,1.1,.9,d*.5,'#c8a878');B.glow(w*.3,2.35,-.1+d*.25+.02,.4,.4,.03,'#ffc860');B.box(w*.3,2.88,-.1,1.35,.14,d*.62,'#8f3822')}
  if(l>=4){for(let i=0;i<7;i++)B.glow(-w*.4+i*w*.133,1.62-Math.sin(i/6*Math.PI)*.18,fz+.45,.12,.14,.12,['#ffd060','#ff8a60','#8ae0ff'][i%3])}},
 forge(B,w,d,l){
  const anvil=(x,z)=>{B.up(x,0,z,.4,.45,.34,'#5a3e26');B.up(x,.45,z,.5,.14,.34,'#3a3a44');B.up(x,.59,z,.95,.2,.4,'#70707c')};
  if(!l){tentAt(B,-w*.22,-d*.2,w*.5,d*.7,1.5,'#8a5a3a','#76482e');anvil(w*.12,d*.15);B.up(w*.34,0,-d*.1,.8,.35,.8,'#5c5760');B.glow(w*.34,.4,-d*.1,.45,.12,.45,'#ff7a20');return}
  house(B,0,-.1,w*.9,d*.8,l,ROOF.forge,'#8a7a70',true);anvil(.1,.45);B.up(-w*.27,0,-.35,1.2,.9,.9,'#5c5760');B.glow(-w*.27,.55,.12,.6,.45,.04,'#ff7a20');B.up(-w*.27,.9,-.45,.55,1.9+l*.25,.55,'#544f58');
  B.up(w*.32,0,-.4,.9,.75,.6,'#6a4a2a');for(let i=0;i<Math.min(l,3);i++)B.box(w*.22+i*.2,.82,-.4,.12,.08,.5,'#f0c040');if(l>=2)rack(B,w*.3,.55);if(l>=3)barrel(B,-w*.42,.7);if(l>=4){B.glow(.1,.83,.45,.3,.06,.12,'#ffb040');for(const q of[-1,1])banner(B,q*(w/2+.15)-(q>0?.5:0),-d*.3,'#b83a2a',3)}},
 post(B,w,d,l){house(B,-w*.08,-.3,w*.68,d*.62,l,ROOF.post,'#a89070');
  post(B,w*.4,.4,2);B.box(w*.4+.25,1.8,.4,.7,.2,.06,'#d8b878',.1);B.box(w*.4-.22,1.45,.4,.7,.2,.06,'#d8b878',-.15);B.box(w*.4+.18,1.12,.4,.6,.2,.06,'#d8b878');
  B.up(-w*.12,0,d*.34,1.5,.62,.75,'#6a4a2a');B.box(-w*.12,.66,d*.34,1.3,.04,.6,'#e8d8a8');B.glow(-w*.3,.7,d*.34,.1,.05,.1,'#c03a2a');
  if(l>=2){sack(B,w*.28,d*.36);crate(B,w*.34,-d*.3)}if(l>=3){B.up(w*.18,.45,d*.05,1.5,.35,.85,'#8f6a3a');for(const q of[-1,1])for(const r of[-1,1])B.box(w*.18+q*.55,.3,d*.05+r*.48,.56,.56,.1,'#4a3422',0,0,.78)}if(l>=4){banner(B,-w*.45,d*.2,'#3f7a3a',3.2);B.glow(w*.4,2.1,.4,.2,.24,.2,'#ffd060')}},
 yard(B,w,d,l){fence(B,-w/2,-d/2,w/2,d/2,.6,1);B.quad(-w/2+.1,-d/2+.1,w/2-.1,d/2-.1,.02,'#6e5a3e');
  const spots=[[-w*.22,-d*.2],[w*.18,-d*.22],[-w*.25,d*.14],[w*.25,d*.1]];for(let i=0;i<Math.max(1,Math.min(4,l));i++)dummyShape(B,spots[i][0],spots[i][1],l>=3&&i<2?'#9a8a8a':'#c8a060');
  if(l>=1)rack(B,w*.3,-d*.42);if(l>=2){for(let i=0;i<3;i++){B.up(w*.02,i*.26,-d*.4,.7-i*.18,.26,.3,i%2?'#f1e4c6':'#b83a2a')}barrel(B,-w*.4,d*.32)}
  if(l>=3){for(const q of[-1,1])for(const r of[-1,1])post(B,-w*.34+q*.55,-d*.32+r*.45,2.2);B.box(-w*.34,2.2,-d*.32,1.4,.16,1.2,'#8f6a3a');for(const q of[-1,1])B.box(-w*.34,2.55,-d*.32+q*.55,1.4,.1,.1,'#5a3e26');B.box(-w*.34,3.25,-d*.32,1.6,.14,1.4,'#7a2a2a')}
  if(l>=4){for(const q of[-1,1])banner(B,q*w/2-(q>0?.4:0),d/2,'#b83a2a',2.8);brazier(B,w*.42,d*.28)}},
 pen(B,w,d,l){fence(B,-w/2,-d/2,w/2,d/2,l>=2?.62:.45,1);
  B.up(-w*.3,0,-d*.28,1,.34,.8,'#c8a838',.2);B.up(-w*.26,.3,-d*.3,.6,.22,.5,'#d8b848',-.3);B.up(w*.3,0,d*.2,.9,.22,.45,'#6a4a2a');B.box(w*.3,.23,d*.2,.72,.04,.3,'#6ab0d8');
  if(!l){return}house(B,w*.18,-d*.3,w*.4,d*.3,Math.max(1,l-1),ROOF.pen,'#a8784a');if(l>=3){B.up(-w*.34,0,d*.18,.12,.9,.12,'#5a3e26');B.box(-w*.34,.96,d*.18,.7,.14,.7,'#8a5a3a');B.box(-w*.34,.5,d*.18,.5,.1,.5,'#8a5a3a')}
  if(l>=4){for(const q of[-1,1])lantern(B,q*w*.24,d/2,'#8ae0a8',1.3);B.box(0,1.75,d/2,w*.5,.14,.14,'#f0c040')}},
 trophy(B,w,d,l){const h=1.5+l*.3,st='#8a8488';B.up(0,0,-d*.15,w*.95,.3,d*.75,'#5c5760');B.up(0,.3,-d*.28,w*.82,h,d*.45,st);
  B.glow(0,.95,-d*.05+.02,.9,1.3,.04,'#140c10');const n=2+Math.min(2,Math.floor(l/2))*2;for(let i=0;i<n;i++){const x=(i%2?1:-1)*(w*.2+Math.floor(i/2)*w*.19);B.up(x,.3,d*.12,.34,h,.34,'#b0a8ac');B.up(x,.3+h,d*.12,.5,.18,.5,'#c8c0c4')}
  B.up(0,.3+h+.18,-d*.12,w,.3,d*.72,'#9a9298');for(let i=0;i<3;i++)B.up(0,.3+h+.48+i*.24,-d*.12,w*(.8-i*.24),.24,d*.5,ROOF.trophy[i%2]);
  if(l>=2)for(const q of[-1,1])B.box(q*w*.32,.3+h*.55,-d*.05+.06,.5,h*.65,.05,'#a8302a');if(l>=3)B.glow(0,.3+h+1.3,-d*.12,.34,.34,.34,'#ffd060',.78);
  if(l>=4){for(const q of[-1,1]){B.up(q*w*.44,.3+h+.45,-d*.12,.4,.7,.4,'#f0c040');B.glow(q*w*.44,.3+h+1.25,-d*.12,.2,.2,.2,'#fff0a0',.78)}}},
 altar(B,w,d,l){const rune=['#a26cff','#b88aff','#d0a8ff','#ffd8ff','#ffe8a0'][l];
  B.up(0,0,0,w*.9,.22,d*.9,'#4c4854');if(l>=1)B.up(0,.22,-.1,w*.62,.22,d*.62,'#5c5766');B.up(0,l?.44:.22,-.2,1.1,.7,.7,'#6c6678');B.glow(0,(l?.44:.22)+.35,.17,.3,.3,.04,rune);
  candles(B,-.9,.55);candles(B,.9,.5);if(!l)return;const n=Math.min(4,l+1),pos=[[-.42,-.34],[.42,-.34],[-.46,.28],[.46,.28]];
  for(let i=0;i<n;i++){const x=pos[i][0]*w,z=pos[i][1]*d,h=1.4+l*.3-(i>1?.7:0);B.up(x,.2,z,.42,h,.42,'#7a7488');B.up(x,.2+h,z,.6,.18,.6,'#8a8498');B.glow(x,.2+h*.6,z+.22,.14,.4,.03,rune)}
  if(l>=3){B.box(0,.2+1.4+l*.3+.24,-.34*d,w,.24,.5,'#6c6678');B.glow(0,.2+1.4+l*.3+.24,-.34*d+.27,w*.5,.1,.03,rune)}},
 study(B,w,d,l){if(!l){tentAt(B,-w*.18,-d*.22,w*.55,d*.65,1.4,'#3a5a7a','#304c68');B.up(w*.2,0,d*.06,1.1,.6,.7,'#6a4a2a');B.box(w*.2,.64,d*.06,.5,.06,.36,'#e8d8a8',.3);B.glow(w*.34,.75,d*.02,.1,.22,.1,'#ffd060');books(B,w*.3,-d*.3);return}
  house(B,0,-.2,w*.82,d*.72,l,ROOF.study,'#b8a890');books(B,w*.34,d*.34);
  if(l>=3){B.up(-w*.3,0,d*.34,.12,.9,.12,'#4a3422');B.box(-w*.3,1.02,d*.34,.24,.24,.95,'#b08a3a',.5,-.5)}if(l>=4)B.glow(w*.28,3.6,-.2,.3,.3,.3,'#8ae0ff',.78)},
 tent(B,w,d){tentAt(B,0,-.2,w*.8,d*.85,1.7,'#a8522e','#924526');B.up(w*.36,0,d*.3,.5,.4,.4,'#6a4a2a');lantern(B,-w*.42,d*.34,'#ffd060',1)},
 stash(B,w,d){const h=.62;B.up(-.2,h-.18,0,w*.68,.6,d*.6,'#7a5230');for(const q of[-1,1])for(const r of[-1,1]){B.box(-.2+q*w*.23,.42,r*d*.34,.8,.8,.1,'#3e2c1e',0,0,.78);B.box(-.2+q*w*.23,.42,r*d*.34,.8,.8,.1,'#4a3422')}
  crate(B,-.75,0,.6,1.04);crate(B,0,.05,.5,1.04);B.box(.6,1.2,0,.6,.35,.5,'#8a6a42',.3);B.box(w*.38,h-.1,0,w*.3,.1,.1,'#5a3e26',0,0,-.35);sack(B,w*.42,d*.28);barrel(B,-w*.5,-.1)},
 board(B,w,d){for(const q of[-1,1])post(B,q*w*.4,0,2);B.box(0,1.4,0,w*.92,1.05,.14,'#7a5634');B.box(0,2,0,w*1.05,.18,.34,'#a8442a');
  const p=[[-.9,1.55,.55,.62],[-.15,1.3,.5,.55],[.6,1.58,.62,.5],[.95,1.15,.38,.45]];for(const[x,y,a,b]of p){B.box(x,y,.09,a,b,.03,'#e8d8a8',0,0,(rand()-.5)*.2);B.box(x,y+b*.32,.12,.08,.08,.03,'#b83a2a')}}};

/* ---------- buildings: rebuilt only when something about them changes ---------- */
const built={};let inited=false;
function statue(kind,x,y,z,s,parent){const src=parts[kind];if(!src)return;const g=new THREE.Group();for(const n in src){const m=src[n].clone();m.material=stoneStatueM;m.userData.shared=1;m.castShadow=true;g.add(m)}g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g)}
function make(id,l,choices,dmg,here,S){const o=CB[id],w=o.w*U,d=o.h*U;seed=101+Object.keys(CB).indexOf(id)*37;const B=builder();B.damage(!!dmg);
 if(o.up&&!o.stand&&!l)plot(B,w,d,here);else MK[id](B,w,d,l);
 if(o.up)for(let i=0;i<l;i++){const name=PROPS[id][i][choices[i]?1:0],side=i%2?1:-1,x=side*(w/2+(i<2?-.15:.42)),z=d/2+(i<2?.42:-.35);PROP[name](B,x,z)}
 B.damage(false);
 if(dmg){for(let i=0;i<14;i++){const x=(rand()-.5)*w*1.1,z=d*.2+rand()*d*.5;B.up(x,0,z,.2+rand()*.4,.12+rand()*.26,.2+rand()*.3,rand()<.5?'#3a3438':'#2a1c14',rand()*3)}for(let i=0;i<3;i++)B.box((i-1)*w*.24,.55+i*.2,d*.42,w*.42,.16,.16,'#2a1c14',rand(),0,(rand()-.5)*1.1)}
 const g=B.mesh();g.position.set(X(o.x),0,Z(o.y));
 if(id==='trophy'&&l>=2){statue('garg',-w/2-.9,0,d*.1,1.1,g);if(l>=4)statue('dragon',-w/2-1,0,d/2+1.1,.6,g)}
 return g}
function refresh(S){const camp=S.camp||{b:{}};for(const id in CB){const o=CB[id],b=camp.b[id],l=b?b.l:0,here=!o.k||api.cHere(o.k),c=b?b.c:[],key=l+':'+c.join('')+':'+(b&&b.d?1:0)+':'+(here?1:0);
  if(built[id]&&built[id].key===key)continue;if(built[id])drop(built[id].g);const g=make(id,l,c,b&&b.d,here,S);root.add(g);built[id]={key,g,l,d:!!(b&&b.d),here}}
  garden()}

/* ---------- the hall garden: a stand for every boss, the relics, rivals and hunters ---------- */
let hall=null,hallKey='';
function garden(){const up=api.cHallUp(),list=up?api.campStands():null;let key='';
  if(list){let ready='';for(const q of list)if(q.kind==='relic'||q.kind==='boss'&&q.done)ready+=model(q.k)?1:0;key=list.map(q=>q.k+(q.done?1:0)).join()+ready}
  if(key===hallKey)return;hallKey=key;if(hall){drop(hall);hall=null}if(!list)return;
  const B=builder(),by=new Map(),put=(m,x,y,z,s,turnY)=>{const cs=Math.cos(turnY),sn=Math.sin(turnY);for(const{p,n,uv,c,mat}of m.list){let a=by.get(mat);if(!a)by.set(mat,a={p:[],n:[],uv:[],c:c?[]:null});if(c)for(const v of c)a.c.push(v);for(let i=0;i<p.length;i+=3){a.p.push(x+(p[i]*cs+p[i+2]*sn)*s,y+p[i+1]*s,z+(-p[i]*sn+p[i+2]*cs)*s);a.n.push(n[i]*cs+n[i+2]*sn,n[i+1],-n[i]*sn+n[i+2]*cs)}for(let i=0;i<uv.length;i++)a.uv.push(uv[i])}};
  for(const q of list){const x=X(q.p[0]),z=Z(q.p[1]),col=api.troCol(q);
    if(q.kind==='boss'){B.up(x,0,z,.82,.34,.66,'#77727c');B.up(x,.34,z,.66,.08,.54,q.done?'#c8b070':'#8a848c');
      if(!q.done){for(const[dx,dy]of[[-.1,.84],[0,.9],[.1,.84],[.1,.76],[0,.68],[0,.48]])B.up(x+dx,dy-.04,z,.1,.09,.1,'#4a4468')}
      else{const m=model(q.k);if(m)put(m,x,.42,z,Math.min(1.3/m.h,1.1/m.w),0);else B.glow(x,.72,z,.22,.3,.22,col,.8)}}
    else if(q.kind==='relic'){B.up(x,0,z,.4,.52,.4,'#b0a8ac');B.up(x,.52,z,.5,.09,.5,'#c8c0c4');B.glow(x,.63,z,.4,.03,.4,col,.6);const m=model(q.k);if(m)put(m,x,.72,z,Math.min(.8/m.h,.6/m.w),.5);else B.glow(x,.92,z,.2,.28,.2,col,.8)}
    else{B.up(x,0,z,.09,.72,.09,'#5a4030');B.up(x,.72,z,.36,.4,.07,q.done?col:'#55505c');B.up(x,.62,z,.22,.1,.07,q.done?col:'#55505c');if(q.done){B.up(x,.86,z+.05,.14,.14,.03,'#f1e4c6')}}}
  hall=B.mesh();
  for(const[mat,a]of by){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(a.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(a.uv,2));if(a.c)g.setAttribute('color',new THREE.Float32BufferAttribute(a.c,3));const o=new THREE.Mesh(g,mat);o.castShadow=true;o.userData.own=1;hall.add(o)}
  root.add(hall)}

/* ---------- people and dummies: one instanced box ---------- */
const MAXN=900,pm=new THREE.InstancedMesh(unit,new THREE.MeshLambertMaterial(),MAXN);pm.instanceMatrix.setUsage(THREE.DynamicDrawUsage);pm.setColorAt(0,C.set('#fff'));pm.instanceColor.setUsage(THREE.DynamicDrawUsage);pm.frustumCulled=false;pm.castShadow=true;pm.count=0;world.add(pm);
let pn=0;const base=new THREE.Matrix4(),part=new THREE.Matrix4(),q=new THREE.Quaternion(),eu=new THREE.Euler(),vp=new THREE.Vector3(),vs=new THREE.Vector3(),cache=new Map();
const col=s=>{let c=cache.get(s);if(!c){c=new THREE.Color(s);cache.set(s,c)}return c};
let into=null;const solid=new Map(),mat=(c,lit)=>{const key=c+(lit?'!':'');let m=solid.get(key);if(!m){m=lit?new THREE.MeshBasicMaterial({color:c,toneMapped:false}):new THREE.MeshLambertMaterial({color:c});solid.set(key,m)}return m};
const bit=(x,y,z,w,h,d,c,rx=0,rz=0,lit=0)=>{vp.set(x,y,z);vs.set(w,h,d);q.setFromEuler(eu.set(rx,0,rz));part.compose(vp,q,vs);if(into){const m=new THREE.Mesh(unit,mat(c,lit));m.matrixAutoUpdate=false;m.matrix.copy(part);m.castShadow=!lit;m.userData.shared=1;into.add(m);return}if(pn>=MAXN)return;part.premultiply(base);pm.setMatrixAt(pn,part);pm.setColorAt(pn++,col(c))};
// a limb swung about its top
const limb=(x,top,w,len,d,c,a,z=0)=>bit(x,top-Math.cos(a)*len/2,z+Math.sin(a)*len/2,w,len,d,c,-a);
function person(x,y,face,walk,L,t,act){const s=(L.small||1)*1.18,sw=walk?Math.sin(t*9+x*.3):0,bob=walk?Math.abs(sw)*.07:Math.sin(t*2+x)*.015;
 vp.set(X(x),bob,Z(y));q.setFromEuler(eu.set(0,Math.PI/2-face,0));vs.set(s,s,s);base.compose(vp,q,vs);body(L,sw,act,false)}
// near: a portrait, with a face worth looking at
function body(L,sw,act,near){const wd=L.wide||1,robe=L.ex==='robe',id=L.id;
 for(const k of[-1,1]){limb(k*.16*wd,.62,.24,.6,.28,L.legs,k*sw*.7);const a=act&&k>0?1.9:-k*sw*.6;limb(k*.45*wd,1.27,.19,.62,.23,L.shirt,a);bit(k*.45*wd,1.27-Math.cos(a)*.66,Math.sin(a)*.66,.17,.15,.2,L.skin,-a)}
 bit(0,.96,0,.68*wd,.7,.44,L.shirt);if(robe){bit(0,.45,0,.72*wd,.6,.5,L.shirt)}bit(0,.66,0,.7*wd,.1,.46,'#3a2a1c');
 bit(0,1.58,0,.58,.54,.52,L.skin);bit(-.13,1.6,.27,.09,.1,.02,'#1a1210');bit(.13,1.6,.27,.09,.1,.02,'#1a1210');
 const h=L.hat,hc=L.hc;
 if(h==='bald')bit(0,1.87,0,.5,.06,.44,L.skin);
 else if(h==='hood'){bit(0,1.89,-.03,.68,.16,.62,hc);bit(0,1.6,-.3,.68,.6,.12,hc);for(const k of[-1,1])bit(k*.32,1.6,-.02,.1,.58,.56,hc)}
 else if(h==='wide'){bit(0,1.89,0,1,.09,.94,hc);bit(0,2.02,0,.5,.22,.46,hc)}
 else if(h==='helm'){bit(0,1.9,0,.66,.2,.6,hc);bit(0,2.05,0,.12,.14,.5,'#b83a2a')}
 else if(h==='cap'){bit(0,1.9,0,.62,.17,.56,hc);bit(0,1.85,.34,.4,.07,.18,hc)}
 else if(h==='tall'){bit(0,1.88,0,.8,.07,.74,hc);bit(0,2.18,0,.5,.56,.46,hc);bit(0,1.98,0,.53,.1,.49,'#8a2a5a')}
 else if(h==='band'){bit(0,1.83,0,.62,.13,.56,hc);bit(0,1.93,-.04,.54,.1,.46,L.hair)}
 else if(h==='point'){bit(0,1.9,0,.86,.08,.8,hc);bit(0,2.08,0,.46,.3,.42,hc);bit(.03,2.34,-.03,.28,.26,.26,hc);bit(.08,2.54,-.07,.13,.18,.12,hc)}
 else{bit(0,1.88,-.02,.62,.14,.56,h==='bun'?hc:L.hair);bit(0,1.64,-.28,.6,.4,.08,L.hair);if(h==='bun')bit(0,1.98,-.2,.3,.24,.3,hc)}
 const ex=L.ex;
 if(ex==='apron'){bit(0,.82,.24,.48,.7,.05,'#e8e0d0')}
 else if(ex==='beard'){bit(0,1.36,.24,.46,.3,.14,L.hair==='#1a1410'?'#2a2018':L.hair);bit(0,1.47,.29,.3,.08,.04,'#3a2a20')}
 else if(ex==='quiver'){bit(.14,1.12,-.32,.2,.7,.18,'#6a4024',0,-.4);bit(.31,1.55,-.32,.18,.14,.16,'#e8e0d0',0,-.4)}
 else if(ex==='scroll'){bit(-.1,1.05,-.3,.62,.16,.16,'#e8d8a8',0,.6)}
 else if(ex==='chain'){bit(0,1.14,.24,.36,.07,.03,'#f0c040');bit(0,1.02,.24,.14,.16,.03,'#f0c040')}
 else if(robe)bit(0,.96,.235,.12,.7,.02,'#c8a040');
 if(near){for(const k of[-1,1]){bit(k*.13,1.6,.262,.13,.13,.01,'#f4f0e8');bit(k*.13,1.6,.285,.06,.09,.01,'#1a1210');bit(k*.13,1.7,.28,.16,.035,.03,L.hair==='#e8e0d0'?'#b8b0a0':L.hair,0,k*(id==='holt'?.35:id==='bram'?.2:-.08))}
  bit(0,1.51,.29,.09,.11,.07,'#b87a5a');if(L.ex!=='beard')bit(0,1.4,.265,id==='grimsby'?.13:.2,.045,.01,'#6a2a20')}
 // the tool of their trade, in hand
 const hx=.45*wd,hy=.62,wood='#7a5230',steel='#b8bcc8',gold='#f0c040';
 if(id==='marta'){bit(hx+.03,.86,.17,.08,.66,.07,'#c89458',0,-.12);bit(hx+.11,1.26,.17,.24,.3,.08,'#d8a868',0,-.12);bit(hx+.11,1.29,.215,.14,.18,.02,'#8a5a2a',0,-.12);bit(0,1.93,.02,.64,.07,.58,'#f4f0e8');for(const k of[-1,1])bit(k*.21,1.48,.262,.09,.07,.01,'#e07a70')}
 else if(id==='bram'){bit(hx+.04,.6,.2,.1,.9,.1,wood);bit(hx+.04,1.1,.2,.46,.32,.3,'#6a6a74');bit(hx+.04,1.1,.36,.2,.2,.04,'#9a9aa4');bit(0,.82,.245,.56*wd,.8,.04,'#4a3020')}
 else if(id==='nell'){for(const[dy,dz,a]of[[.45,.1,.45],[0,.2,0],[-.45,.1,-.45]])bit(-hx-.08,hy+.3+dy,.12+dz,.09,.52,.09,wood,a);bit(-hx-.08,hy+.3,.14,.02,1.3,.02,'#e8e0d0');bit(.3,1.62,-.3,.06,.3,.06,'#d04a3a',0,-.4);bit(.4,1.66,-.3,.06,.3,.06,'#e8e0d0',0,-.4)}
 else if(id==='odile'){for(const k of[-1,1]){for(const[ox,oy,ow,oh]of[[0,.085,.18,.025],[0,-.085,.18,.025],[-.085,0,.025,.17],[.085,0,.025,.17]])bit(k*.13+ox,1.6+oy,.3,ow,oh,.02,gold)}bit(0,1.6,.3,.08,.025,.02,gold);bit(hx-.05,.9,.3,.56,.44,.04,'#e8d8a8',-.2);bit(hx-.16,.95,.33,.09,.09,.02,'#c03a2a',-.2);bit(hx+.06,.82,.33,.2,.03,.02,'#5a7a4a',-.2,.5);bit(-.24,.66,.25,.18,.18,.06,gold);bit(-.24,.66,.29,.11,.11,.01,'#f4f0e8')}
 else if(id==='holt'){bit(-.13,1.44,.3,.24,.11,.07,'#8a8a92',0,.25);bit(.13,1.44,.3,.24,.11,.07,'#8a8a92',0,-.25);bit(0,1.3,.02,.74*wd,.15,.54,'#c02a2a');bit(.18,.98,.27,.18,.56,.05,'#c02a2a');bit(.18,.74,.29,.18,.07,.03,'#f1e4c6');for(const k of[-1,1])bit(k*.16,.84,.42,.035,.7,.035,steel,.5,k*.7);bit(0,.74,.4,.26,.2,.2,'#c02a2a')}
 else if(id==='pip'){const sq=1+Math.sin(performance.now()/260)*.06;bit(-.42,1.5,0,.34/sq,.28*sq,.32,'#6ac84a');bit(-.49,1.53,.17,.06,.08,.01,'#14240e');bit(-.35,1.53,.17,.06,.08,.01,'#14240e');bit(hx,.66,.14,.14,.14,.14,'#c8905a');bit(0,.7,.24,.3,.22,.08,'#7a5230')}
 else if(id==='grimsby'){for(const[ox,oy,ow,oh]of[[0,.11,.22,.035],[0,-.11,.22,.035],[-.11,0,.035,.22],[.11,0,.035,.22]])bit(.13+ox,1.6+oy,.3,ow,oh,.02,gold);bit(.24,1.3,.29,.015,.3,.015,gold);bit(hx+.02,.86,.16,.2,.3,.16,'#f4ecd8',0,.1);bit(hx+.05,1.12,.16,.15,.26,.13,'#f4ecd8',0,.25);bit(hx+.1,1.32,.16,.09,.2,.09,'#e8dcc0',0,.45);bit(-.16,1.42,.29,.14,.05,.03,'#d8d8d8',0,.4);bit(.16,1.42,.29,.14,.05,.03,'#d8d8d8',0,-.4)}
 else if(id==='vey'){bit(hx,.7,.22,.12,.06,.2,gold);bit(hx,.92,.24,.14,.4,.14,'#f4ecd8');bit(hx,1.2,.24,.09,.15,.09,'#ffb030',0,0,1);bit(hx,1.31,.24,.05,.1,.05,'#fff0a0',0,0,1);for(const k of[-1,1])bit(k*.34,1.3,.02,.12,.3,.56,'#c8a040')}
 else if(id==='tansy'){bit(hx+.03,.82,.16,.09,.66,.09,wood);bit(hx+.03,1.18,.16,.36,.16,.16,steel);bit(0,.66,0,.74*wd,.16,.5,'#6a4024');for(const k of[-.2,0,.2])bit(k,.6,.27,.09,.2,.05,k?steel:wood);bit(-.05,1.02,-.3,.14,.8,.05,steel,0,.7);bit(.2,1.38,-.3,.24,.16,.07,wood,0,.7);bit(.12,1.4,.34,.025,.025,.16,steel)}
 else if(id==='fenwick'){for(const k of[-1,1]){for(const[ox,oy,ow,oh]of[[0,.09,.2,.025],[0,-.09,.2,.025],[-.09,0,.025,.19],[.09,0,.025,.19]])bit(k*.13+ox,1.6+oy,.3,ow,oh,.02,'#2a2a34')}bit(0,1.62,.3,.08,.025,.02,'#2a2a34');bit(-hx+.08,.94,.3,.5,.62,.18,'#8a2a2a');bit(-hx+.1,.94,.31,.44,.54,.18,'#e8d8a8');bit(-hx+.06,.94,.41,.44,.54,.02,'#8a2a2a');bit(hx+.03,.92,.14,.05,.62,.02,'#f4f4f4',0,-.35);bit(hx+.15,1.24,.14,.14,.3,.02,'#d8e8ff',0,-.35);bit(0,2.1,.23,.12,.12,.02,'#f0d860',0,.78)}}
// Head to toe, for the talking scenes
function portrait(L){const g=new THREE.Group(),inn=new THREE.Group();g.add(inn);into=inn;body(L,0,false,true);for(const k of[-1,1])bit(k*.16*(L.wide||1),.02,.06,.27,.12,.38,'#241a14');into=null;
 let t=0;const k=(L.small||1);inn.scale.setScalar(k);return{g,in:inn,ms:[],p:{},rig:0,mat(){},step(dt){t+=dt;inn.position.y=Math.sin(t*2.2)*.025},free(){g.removeFromParent()}}}
// a training dummy in the yard fight
function dummy(e,t){const f=e.hitT>0,k=Math.max(.7,e.r/8),lean=f?Math.sin(t*50)*.12:0;vp.set(X(e.x),0,Z(e.y));q.setFromEuler(eu.set(0,0,lean));vs.set(k,k,k);base.compose(vp,q,vs);const c=f?'#ffffff':'#c8a060';
 bit(0,.55,0,.22,1.1,.22,'#5a3e26');bit(0,.06,0,.9,.12,.9,'#4a3422');bit(0,1.3,0,.8,.75,.46,c);bit(0,1.5,0,1.35,.15,.15,'#7a5634');bit(0,1.95,0,.5,.48,.44,c);bit(0,1.32,.25,.36,.36,.03,e.post?'#3a5ab8':'#b83a2a');bit(0,1.32,.28,.14,.14,.03,'#f1e4c6');for(const s of[-1,1])bit(s*.12,2,.23,.09,.09,.02,'#1a1210')}

/* ---------- the training yard: what you see while you practise, in the middle of the camp ---------- */
let firePit=null,yard=null;
const BRAZIERS=[[12,10],[152,6],[292,10],[12,198],[292,198]];
function buildYard(){const B=builder(),sand=['#b08a58','#a88252','#b7915e','#a37d4e'],wood='#8a5e34',dark='#5a3c22';
 let n=7;const rn=()=>(n=(n*16807)%2147483647)/2147483647;
 for(let y=8;y<200;y+=12)for(let x=8;x<296;x+=12){B.quad(X(x),Z(y),X(x+12),Z(y+12),.024,sand[rn()*4|0])}
 // a ring of paler sand to stand in
 for(let i=0;i<34;i++){const a=i*TAU/34;B.up(X(152+Math.cos(a)*46),.02,Z(104+Math.sin(a)*40),.34,.025,.34,'#e0c890',-a)}
 const post=(x,y,h)=>B.up(X(x),0,Z(y),.2,h,.2,dark),rail=(x1,y1,x2,y2,h)=>{const cx=(x1+x2)/2,cy=(y1+y2)/2,w=Math.abs(x2-x1)*U||.1,d=Math.abs(y2-y1)*U||.1;B.up(X(cx),h,Z(cy),w,.11,d,wood)};
 // fence: tall at the back and sides, low in front so it never hides you
 for(let x=8;x<296;x+=24){post(x,8,1.15);rail(x,8,x+24,8,.45);rail(x,8,x+24,8,.85);post(x,200,.5);rail(x,200,x+24,200,.3)}
 for(let y=8;y<200;y+=24){for(const x of[8,296]){post(x,y,.85);rail(x,y,x,y+24,.34);rail(x,y,x,y+24,.62)}}post(296,8,1.15);post(296,200,.5);
 // braziers, weapon rack, straw bales, targets and a banner along the back
 for(const[x,y]of BRAZIERS){B.up(X(x),0,Z(y),.18,y>100?.5:1.15,.18,'#3a3438');B.up(X(x),y>100?.5:1.15,Z(y),.62,.24,.62,'#4a4248')}
 const rx=X(56),rz=Z(-4);B.up(rx-1,0,rz,.14,1.2,.14,dark);B.up(rx+1,0,rz,.14,1.2,.14,dark);B.up(rx,.9,rz,2.2,.1,.14,wood);for(let i=0;i<5;i++){const x=rx-.8+i*.4;B.up(x,.2,rz+.12,.09,1.1,.07,'#c8ccd8');B.up(x,.3,rz+.14,.26,.09,.09,'#c8a040')}
 for(const[x,y]of[[236,-6],[254,-4],[245,-5]]){const up=x===245?.52:0;B.up(X(x),up,Z(y),1.5,.52,.8,'#d8b048');B.up(X(x),up+.2,Z(y),1.52,.08,.82,'#8a6a28')}
 for(const x of[104,200]){B.up(X(x),0,Z(-4),.14,1,.14,dark);B.up(X(x),1,Z(-4),1.1,1.1,.14,'#e8dcc0');B.up(X(x),1.22,Z(-4)+.08,.66,.66,.04,'#b83a2a');B.up(X(x),1.42,Z(-4)+.11,.26,.26,.04,'#f1e4c6')}
 for(const k of[-1,1])B.up(X(152+k*26),0,Z(-6),.16,2.9,.16,dark);B.up(X(152),2.1,Z(-6),6,.8,.08,'#a8342a');B.up(X(152),2.34,Z(-6)+.06,1.1,.34,.04,'#f0c040');
 yard=B.mesh();root.add(yard)}
function yardShow(on,t){if(on&&!yard)buildYard();if(yard)yard.visible=on;if(firePit)firePit.visible=!on;if(!on)return;
 for(let i=0;i<BRAZIERS.length;i++){const[x,y]=BRAZIERS[i],low=y>100,fx=X(x),fz=Z(y),h=low?.78:1.45;flames(fx,h,fz,low?.34:.5,t,i*1.7);halo(fx,h+.3,fz,low?1.4:2.4,'#ffa040',.32);glow(x,y,low?16:30,'#ff9a40',.2)}}

/* ---------- what moves ---------- */
function flames(x,y,z,s,t,seedN){for(let i=0;i<7;i++){const u=(t*(1.1+i*.13)+i*.37+seedN)%1,a=i*2.4+seedN;cube(x+Math.cos(a)*.34*s*(1-u),y+u*1.25*s,z+Math.sin(a)*.34*s*(1-u),(.42*(1-u)+.08)*s,u<.25?'#ffe07a':u<.6?'#ff9a2a':'#e0501a')}}
function scenery(t,S,pop,now){
 const fx_=X(CFIRE[0]),fz=Z(CFIRE[1]),fl=.92+.08*Math.sin(t*9)*Math.sin(t*5.3);
 flames(fx_,.28,fz,1.15,t,0);halo(fx_,1,fz,5.2*fl,'#ff9a40',.34);glow(CFIRE[0],CFIRE[1],64*fl,'#ff8a30',.3);
 for(let i=0;i<4;i++){const u=(t*.35+i*.29)%1;cube(fx_+Math.sin(t+i*2)*.5,1.2+u*3,fz+Math.cos(t*.7+i)*.4,.07*(1-u)+.02,'#ffc060')}
 const g=CB.gate;for(const s of[-1,1]){const bx=X(g.x)+s*3.6,bz=Z(g.y)+1.5;flames(bx,1.45,bz,.55,t,s+2);halo(bx,1.8,bz,2.2,'#ff8a30',.4)}
 halo(X(g.x),1.6,Z(g.y)+.2,3.4,'#6a3aaa',.22+.08*Math.sin(t*1.7));
 for(const id in built){const b=built[id],o=CB[id],x=X(o.x),z=Z(o.y),w=o.w*U,d=o.h*U;
  // a new or rebuilt building drops into place with a puff of dust
  const at=pop&&pop[id],age=at>=0?now-at:9;if(age<.9){const u=Math.min(1,age/.55),e=1+2.7*Math.pow(u-1,3)+1.7*Math.pow(u-1,2);b.g.scale.set(1,Math.max(.05,e),1);for(let i=0;i<16;i++){const a=i*TAU/16,r=(.5+age*2.2);cube(x+Math.cos(a)*w*.5*r,.25+age*(1+(i%3)*.5),z+Math.sin(a)*d*.55*r,Math.max(.02,.34*(1-age/.9)),i%3?'#b8a888':'#ffd060')}}else b.g.scale.y=1;
  if(b.d)for(let i=0;i<5;i++){const u=(t*.3+i*.2)%1;cube(x+Math.sin(i*2.1+t*.4)*w*.22,1.4+u*3.2,z+Math.cos(i*1.7)*d*.2,.2+u*.45,'#2e2a2c',1)}
  if(id==='forge'&&b.l){halo(x-w*.27,.6,z+.2,1.6,'#ff7a20',.45);const u=(t*.6)%1;cube(x-w*.27,2.9+b.l*.25+u*1.6,z-.45,.16+u*.3,'#8a8488')}
  else if(id==='altar'){const y=1.9+Math.sin(t*1.6)*.14+(b.l?.2:0);if(b.l>=2){cube(x,y,z-.2,.3+b.l*.04,'#c8a0ff');halo(x,y,z-.2,1.6+b.l*.3,'#a26cff',.45)}}
  else if(id==='tavern'&&b.l){halo(x,1,z+d*.3,2.4,'#ffb050',.22)}
  else if(!b.l&&o.up&&!o.stand&&b.here)halo(x,.9,z+d/2+.25,1,'#ffd060',.25+.15*Math.sin(t*3))}}

return{root,pm,refresh,person,portrait,dummy,scenery,yardShow,
 init(){if(!inited){inited=true;land()}},
 begin(){pn=0},end(){pm.count=pn;pm.visible=pn>0;if(pn){const a=pm.instanceMatrix,b=pm.instanceColor;a.clearUpdateRanges();a.addUpdateRange(0,pn*16);a.needsUpdate=true;b.clearUpdateRanges();b.addUpdateRange(0,pn*3);b.needsUpdate=true}},
 // one of each kind of material, for the warm-up compile while the game loads
 warm(into){const B=builder();B.box(0,.5,0,1,1,1,'#888888');B.glow(1,.5,0,1,1,1,'#ffffff');into.add(B.mesh());const m=pm.clone();m.count=1;m.setMatrixAt(0,part.identity());m.setColorAt(0,col('#ffffff'));into.add(m);const q_=new THREE.Mesh(parts.slime.body.geometry,stoneStatueM);q_.userData.shared=1;into.add(q_)}};}
