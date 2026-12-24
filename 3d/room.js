// Gloomdelve 3D test room. Stands alone: it never reads or writes the main game's save.
import * as THREE from 'three';
import {GLTFLoader} from './lib/GLTFLoader.js';
import {clone as cloneSkin} from './lib/SkeletonUtils.js';
import {mergeGeometries} from './lib/BufferGeometryUtils.js';
const $=id=>document.getElementById(id),TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const pref={get(k){try{return localStorage.getItem('gd3d_'+k)}catch(e){return null}},set(k,v){try{localStorage.setItem('gd3d_'+k,v)}catch(e){}}};
// Room size in world units. Floor tiles are 4x4.
const HW=18,HD=12,WALLH=4;
const CLS={
 berserker:{n:'Berserker',col:'#d04a3a',hp:170,dmg:26,rate:.95,reach:3.6,arc:1.3,sp:['Cleave','nova'],spd:6.6},
 paladin:{n:'Paladin',col:'#f2c14e',hp:185,dmg:20,rate:1.1,reach:3.2,arc:1.1,sp:['Holy Nova','nova'],spd:6.2},
 assassin:{n:'Assassin',col:'#c43a8a',hp:125,dmg:13,rate:1.9,reach:2.8,arc:1,sp:['Shadow Rush','rush'],spd:7.6},
 archer:{n:'Archer',col:'#6abe30',hp:120,dmg:15,rate:1.4,range:13,sp:['Volley','volley'],spd:7},
 mage:{n:'Wizard',col:'#5b8ef1',hp:100,dmg:18,rate:1.1,range:12,sp:['Fireball','ball'],spd:6.4},
 necro:{n:'Necromancer',col:'#99e550',hp:110,dmg:17,rate:1.1,range:12,sp:['Bone Volley','volley'],spd:6.4},
 monk:{n:'Monk',col:'#df7126',hp:170,dmg:12,rate:2.1,reach:2.7,arc:1,sp:['Flurry','rush'],spd:7.4},
 druid:{n:'Druid',col:'#59c135',hp:145,dmg:19,rate:1,range:11,sp:['Vines','vines'],spd:6.5}};
const FOES={
 minion:{f:'sk_minion',hp:46,dmg:9,spd:3.1,reach:2.1,s:1,gear:['Skeleton_Blade'],atk:'1H_Melee_Attack_Chop'},
 rogue:{f:'sk_rogue',hp:38,dmg:8,spd:4.6,reach:2,s:.95,gear:['Skeleton_Blade'],atk:'1H_Melee_Attack_Slice_Diagonal'},
 mage:{f:'sk_mage',hp:36,dmg:11,spd:2.6,range:11,s:1,gear:['Skeleton_Staff'],atk:'Spellcast_Shoot'},
 warrior:{f:'sk_warrior',hp:260,dmg:20,spd:2.7,reach:3,s:1.5,gear:['Skeleton_Axe','Skeleton_Shield_Large_A'],atk:'2H_Melee_Attack_Chop',boss:1},
 slime:{hp:30,dmg:7,spd:2.6,reach:1.5,s:1}};
const WAVES=[['minion','minion','slime','slime'],['rogue','rogue','minion','mage','slime'],['warrior','mage','mage','slime','slime']];

/* ---------- renderer ---------- */
const cv=$('c');let gfx=pref.get('gfx')||'high';
const R=new THREE.WebGLRenderer({canvas:cv,antialias:devicePixelRatio<2,powerPreference:'high-performance'});
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.25;
const scene=new THREE.Scene();scene.background=new THREE.Color('#0d0a0c');scene.fog=new THREE.Fog('#0d0a0c',30,58);
const cam=new THREE.PerspectiveCamera(38,1,1,90),camT=new THREE.Vector3(),camOff=new THREE.Vector3(0,18,14);
scene.add(new THREE.HemisphereLight('#a9b4e8','#4a3226',1.15));
const sun=new THREE.DirectionalLight('#ffe2b8',1.7);sun.position.set(-7,18,8);scene.add(sun,sun.target);
Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:46});sun.shadow.bias=-.0012;sun.shadow.normalBias=.04;
const heroLight=new THREE.PointLight('#ffc98a',22,11,1.8);scene.add(heroLight);
const torchL=[];
function setGfx(){const hi=gfx==='high';R.setPixelRatio(Math.min(devicePixelRatio,hi?2:1.1));sun.castShadow=hi;sun.shadow.mapSize.set(1024,1024);torchL.forEach(l=>l.visible=hi);$('gfx').textContent='Graphics: '+(hi?'High':'Low');resize()}
function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;const k=w<h?1.36:h<480?.95:1.05;camOff.set(0,15.2*k,12*k);scene.fog.near=30*k;scene.fog.far=58*k;cam.updateProjectionMatrix()}
addEventListener('resize',resize);

/* ---------- models ---------- */
const L=new GLTFLoader(),load=u=>L.loadAsync('./models/'+u);
let dung={},foeSrc={},foeClips={},gear={},heroCfg={},heroSrc={},heroClips={};
const byName=a=>Object.fromEntries(a.map(c=>[c.name,c]));
async function boot(){
 const parts=['dungeon','sk_minion','sk_rogue','sk_mage','sk_warrior','sk_anims','sk_gear'];let done=0;
 const tick=()=>{$('info').textContent='Loading models… '+Math.round(++done/(parts.length+2)*100)+'%'};
 const [d,m,r,g,w,an,ge]=await Promise.all(parts.map(p=>load(p+'.glb').then(x=>{tick();return x})));
 for(const o of[...d.scene.children])dung[o.name]=o;Object.assign(foeSrc,{sk_minion:m.scene,sk_rogue:r.scene,sk_mage:g.scene,sk_warrior:w.scene});
 foeClips=byName(an.animations);for(const o of[...ge.scene.children])gear[o.name]=o;
 heroCfg=await fetch('./models/heroes/heroes.json').then(r=>r.json());tick();
 heroClips=byName((await load('heroes/anims.glb')).animations);tick();
 buildRoom();picks();$('info').textContent='Pick a class. Clear three waves of enemies to open the chest.';$('go').disabled=false}
async function hero(id){if(!heroSrc[id])heroSrc[id]=(await load('heroes/'+heroCfg[id].file)).scene;return cloneSkin(heroSrc[id])}
const solid=[]; // circles things bump into: x,z,r
function inst(name,list){if(!list.length)return;const src=dung[name];src.updateMatrixWorld(true);const g=[];let mat;src.traverse(o=>{if(o.isMesh){const q=o.geometry.clone().applyMatrix4(o.matrixWorld);g.push(q);mat=o.material}});
 const geo=g.length>1?mergeGeometries(g):g[0],im=new THREE.InstancedMesh(geo,mat,list.length),o=new THREE.Object3D();
 list.forEach((t,i)=>{o.position.set(t[0],t[3]||0,t[1]);o.rotation.set(0,t[2]||0,0);o.scale.setScalar(t[4]||1);o.updateMatrix();im.setMatrixAt(i,o.matrix)});
 im.receiveShadow=true;im.castShadow=!name.startsWith('floor');im.frustumCulled=false;scene.add(im)}
let chest,lid;const flames=[];
function buildRoom(){
 {let q;dung.wall.traverse(o=>{if(o.isMesh)q=o.material});q.color.set('#a79cba')}
 const B={},add=(n,...t)=>(B[n]=B[n]||[]).push(t);let seed=7;const rr=()=>(seed=(seed*16807)%2147483647)/2147483647;
 for(let x=-HW+2;x<HW;x+=4)for(let z=-HD+2;z<HD;z+=4){const q=rr();if(q<.12)add('floor_tile_large_rocks',x,z,Math.floor(rr()*4)*Math.PI/2);else if(q<.5){for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const k=rr();add(k<.06?'floor_tile_small_decorated':k<.3?'floor_tile_small_broken_A':k<.45?'floor_tile_small_weeds_A':'floor_tile_small',x+a,z+b,Math.floor(rr()*4)*Math.PI/2)}}else add('floor_tile_large',x,z)}
 const wl=(x,z,r)=>add(rr()<.2?'wall_cracked':rr()<.2?'wall_arched':'wall',x,z,r);
 for(let x=-HW+2;x<HW;x+=4){if(Math.abs(x)<.1)add('wall_doorway',x,-HD-.5,0);else wl(x,-HD-.5,0)}
 for(let z=-HD+2;z<HD;z+=4){wl(-HW-.5,z,Math.PI/2);wl(HW+.5,z,-Math.PI/2)}
 for(const x of[-HW-.5,HW+.5])add('pillar_decorated',x,-HD-.5,0,0,1.02);
 for(const x of[-10,-4,4,10]){add('torch_mounted',x,-HD,0,2.1);flame(x,-HD+.42,2.95)}
 for(const x of[-14,14])add('banner_patternA_red',x,-HD-.5,0);add('banner_shield_red',-7,-HD-.5,0);add('banner_shield_red',7,-HD-.5,0);
 const P=(n,x,z,r,rad,s)=>{add(n,x,z,r,0,s);solid.push({x,z,r:rad})};
 P('barrel_large',-16.4,-10.4,0,1);P('barrel_small_stack',-14.2,-10.9,.2,.9);P('crates_stacked',16,-10.2,.4,1.4);P('crates_stacked',-16.2,9.6,2.2,1.4);P('barrel_large',16.6,9.8,1,1);P('table_medium_broken',13.6,-9.6,.5,1.3);
 for(const[x,z]of[[-9,-3.5],[9,-3.5],[-9,5],[9,5]])P('pillar_decorated',x,z,0,1.2);
 add('candle_triple',-15,8,1);add('candle_triple',13.5,-8.2,1,0);add('coin_stack_small',2.6,-9.6,0);add('coin_stack_small',-2.8,-10,1);
 for(const n in B)inst(n,B[n]);
 chest=dung.chest_gold;chest.position.set(0,0,-9.6);chest.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}if(/lid/.test(o.name))lid=o});scene.add(chest);solid.push({x:0,z:-9.6,r:1.1});
 for(const x of[-10,10]){const l=new THREE.PointLight('#ff9a3c',60,15,1.7);l.position.set(x,3.4,-HD+1.6);scene.add(l);torchL.push(l)}setGfx()}
const flameG=new THREE.ConeGeometry(.17,.5,6),flameM=new THREE.MeshBasicMaterial({color:'#ffb347'});
function flame(x,z,y){const f=new THREE.Mesh(flameG,flameM);f.position.set(x,y,z);f.userData.t=Math.random()*9;scene.add(f);flames.push(f)}

/* ---------- actors ---------- */
function prep(root){root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;o.material=o.material.clone()}});return root}
class Actor{constructor(root,clips,scale){this.root=root;this.g=new THREE.Group();this.g.add(root);root.scale.multiplyScalar(scale);scene.add(this.g);this.mats=[];root.traverse(o=>{if(o.isMesh)this.mats.push([o.material,o.material.emissive?.clone(),o.material.emissiveIntensity])});this.clips=clips;if(clips)this.mx=new THREE.AnimationMixer(root);this.face=0;this.fl=0}
 act(n){const c=this.clips?.[n];return c?this.mx.clipAction(c):null}
 loop(n,sp=1){if(this.busy>0||this.dead)return;const a=this.act(n);if(!a)return;a.timeScale=sp;if(this.cur===a)return;a.reset().setLoop(THREE.LoopRepeat).fadeIn(.14).play();this.cur?.fadeOut(.14);this.cur=a}
 once(n,dur,hold){const a=this.act(n);if(!a){this.busy=dur||.3;return}const len=a.getClip().duration;dur=dur||len;a.reset().setLoop(THREE.LoopOnce);a.clampWhenFinished=true;a.timeScale=len/dur;a.fadeIn(.06).play();if(this.cur&&this.cur!==a)this.cur.fadeOut(.06);this.cur=a;this.busy=hold?1e9:dur*.92}
 flash(){this.fl=.1;for(const[m]of this.mats)if(m.emissive){m.emissive.set('#ffffff');m.emissiveIntensity=.7}}
 step(dt){if(this.busy>0)this.busy-=dt;if(this.fl>0&&(this.fl-=dt)<=0)for(const[m,e,i]of this.mats)if(m.emissive){m.emissive.copy(e);m.emissiveIntensity=i}this.mx?.update(dt);let d=this.face-this.g.rotation.y;d=((d+Math.PI)%TAU+TAU)%TAU-Math.PI;this.g.rotation.y+=d*Math.min(1,dt*14)}
 free(){scene.remove(this.g);this.mx?.stopAllAction();for(const[m]of this.mats)m.dispose()}}
const slimeG=new THREE.SphereGeometry(.85,14,10);slimeG.translate(0,.7,0);const eyeG=new THREE.SphereGeometry(.11,8,6);
function slimeMesh(){const g=new THREE.Group(),b=new THREE.Mesh(slimeG,new THREE.MeshStandardMaterial({color:'#5fd36a',roughness:.25,emissive:'#0f4a22',emissiveIntensity:.6,flatShading:true}));b.castShadow=true;g.add(b);for(const x of[-.27,.27]){const e=new THREE.Mesh(eyeG,new THREE.MeshBasicMaterial({color:'#14201a'}));e.position.set(x,.95,.74);g.add(e)}return g}

/* ---------- state ---------- */
let G=null,cls=pref.get('cls')||'berserker',paused=true;if(!CLS[cls])cls='berserker';
const keys={},joy={id:null,ox:0,oy:0,x:0,y:0};
async function start(){const id=cls;$('go').disabled=true;$('go').textContent='Loading…';let root;try{root=await hero(id)}catch(e){$('info').textContent='That class could not load. Check your connection and try again.';$('go').disabled=false;$('go').textContent='Enter the room';return}
 if(G){G.p.free();G.foes.forEach(f=>f.free());G.shots.forEach(s=>scene.remove(s.m));G.fx.forEach(f=>{scene.remove(f.m);f.m.material.dispose()})}$('num').textContent='';nums.length=0;if(lid)lid.rotation.x=0;
 const C=CLS[id],K=heroCfg[id],p=new Actor(prep(root),heroClips,K.scale||1);Object.assign(p,{C,K,hp:C.hp,max:C.hp,x:0,z:6,at:0,ai:0,dash:0,dcd:0,scd:0,inv:0,face:Math.PI});
 G={p,foes:[],shots:[],fx:[],wave:-1,next:1.2,t:0,delay:[]};if(torchL[0])for(const l of torchL)l.color.set('#ff9a3c');
 $('cls').textContent=C.n;$('cls').style.color=C.col;$('spB').style.setProperty('--c',C.col);$('spB').firstElementChild.textContent=C.sp[0];
 $('menu').classList.add('hide');$('hud').classList.remove('hide');$('go').disabled=false;$('go').textContent='Enter the room';paused=false;camT.set(0,0,5);say('Clear the room!',1.6)}
function say(t,d=1.8){const m=$('msg');m.textContent=t;m.style.opacity=1;clearTimeout(say.t);say.t=setTimeout(()=>m.style.opacity=0,d*1000)}
function spawn(k){const D=FOES[k];let a;if(k==='slime')a=new Actor(prep(slimeMesh()),null,1);else{const r=prep(cloneSkin(foeSrc[D.f]));r.traverse(o=>{if(/handslot/.test(o.name)){const g=D.gear[/r$/.test(o.name)?0:1];if(g){const w=gear[g].clone();w.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.castShadow=true}});o.add(w)}}});a=new Actor(r,foeClips,D.s)}
 let x,z,n=0;do{x=rnd(-HW+3,HW-3);z=rnd(-HD+4,HD-3)}while((Math.hypot(x-G.p.x,z-G.p.z)<7||solid.some(s=>Math.hypot(s.x-x,s.z-z)<s.r+1.2))&&++n<40);
 Object.assign(a,{k,D,x,z,hp:D.hp,max:D.hp,cd:rnd(.4,1.4),r:.75*D.s,sp:1.1,face:rnd(0,TAU),kx:0,kz:0,root0:0});if(D.f)a.once('Spawn_Ground_Skeletons',1.1);a.g.position.set(x,0,z);ring(x,z,1.6*D.s,k==='slime'?'#5fd36a':'#a26cff',.7);G.foes.push(a)}

/* ---------- effects ---------- */
const ringG=new THREE.RingGeometry(.86,1,40);ringG.rotateX(-Math.PI/2);const diskG=new THREE.CircleGeometry(1,36);diskG.rotateX(-Math.PI/2);const bitG=new THREE.TetrahedronGeometry(.16),ballG=new THREE.IcosahedronGeometry(1,1),vineG=new THREE.ConeGeometry(.16,1.7,5);vineG.translate(0,.85,0);
const fxMat=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:THREE.DoubleSide});
function fx(geo,c,x,y,z,dur,step,o){const m=new THREE.Mesh(geo,fxMat(c,o));m.position.set(x,y,z);scene.add(m);const f={m,t:0,dur,step,o:o||1};step(m,0,f);G.fx.push(f);return f}
const ring=(x,z,r,c,d=.4)=>fx(ringG,c,x,.12,z,d,(m,u)=>{m.scale.setScalar(Math.max(.01,r*(.3+.7*u)));m.material.opacity=1-u});
const bits=(x,y,z,c,n=8)=>{for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(1.5,5),vy=rnd(2,6);fx(bitG,c,x,y,z,rnd(.35,.65),(m,u,f)=>{const t=f.t;m.position.set(x+Math.cos(a)*v*t,Math.max(.1,y+vy*t-11*t*t),z+Math.sin(a)*v*t);m.rotation.set(t*9,t*7,0);m.material.opacity=1-u*u})}};
function slash(x,z,a,r,arc,c){const g=new THREE.RingGeometry(r*.55,r,20,1,-arc,arc*2);g.rotateX(-Math.PI/2);const f=fx(g,c,x,1.1,z,.2,(m,u)=>{m.material.opacity=.75*(1-u)},.75);f.m.rotation.y=a-Math.PI/2;f.own=g}
const nums=[],V=new THREE.Vector3();function num(x,y,z,t,c){if(nums.length>28)nums.shift().e.remove();const e=document.createElement('b');e.textContent=t;e.style.color=c;$('num').appendChild(e);nums.push({e,x:x+rnd(-.4,.4),y,z,t:0})}

/* ---------- combat ---------- */
function shoot(x,z,a,o){const m=o.arrow?new THREE.Mesh(arrowG,new THREE.MeshBasicMaterial({color:o.c})):new THREE.Mesh(ballG,new THREE.MeshBasicMaterial({color:o.c}));if(!o.arrow)m.scale.setScalar(o.s||.28);m.position.set(x+Math.sin(a)*1.1,1.3,z+Math.cos(a)*1.1);m.rotation.y=a;scene.add(m);G.shots.push({m,a,t:0,v:o.v||16,foe:o.foe,dmg:o.dmg,r:o.r||.5,boom:o.boom,c:o.c,life:o.life||1.3})}
const arrowG=new THREE.ConeGeometry(.12,1.1,5);arrowG.rotateX(Math.PI/2);
function hurtFoe(e,d,kx,kz){if(e.dead)return;const crit=Math.random()<.18;d=Math.round(d*rnd(.88,1.12)*(crit?1.8:1));e.hp-=d;e.flash();num(e.x,2.6*e.D.s,e.z,d+(crit?'!':''),crit?'#ffd84a':'#fff');bits(e.x,1.2,e.z,e.k==='slime'?'#5fd36a':'#e8dcc4',4);const h=Math.hypot(kx,kz)||1,k=e.D.boss?2:7;e.kx+=kx/h*k;e.kz+=kz/h*k;
 if(e.hp<=0){e.dead=1;e.dt=0;e.busy=0;e.clips?e.once('Death_C_Skeletons',.9,1):0;bits(e.x,1,e.z,e.k==='slime'?'#5fd36a':'#e8dcc4',12)}else if(e.clips&&!e.D.boss&&!(e.wind>0)){e.once('Hit_A',.32)}}
function hurtP(d){const p=G.p;if(p.inv>0||p.dead)return;p.hp-=d;p.flash();p.inv=.35;num(p.x,2.9,p.z,'-'+d,'#ff7a6a');G.shake=.25;if(p.hp<=0){p.hp=0;p.busy=0;p.once(p.K.anims.death,1.1,1);p.dead=1;say('You fell. Try again!',2.4);later(2.2,openMenu)}}
const later=(t,f)=>G.delay.push({t,f});
const alive=()=>G.foes.filter(e=>!e.dead&&e.sp<=0);
const near=(x,z,r)=>{let b=null,bd=r;for(const e of alive()){const d=Math.hypot(e.x-x,e.z-z)-e.r;if(d<bd){bd=d;b=e}}return b};
const angD=(a,b)=>Math.abs(((a-b+Math.PI)%TAU+TAU)%TAU-Math.PI);
function heroAttack(){const p=G.p,C=p.C,t=near(p.x,p.z,C.range||C.reach);if(!t||p.at>0)return;p.at=1/C.rate;p.face=Math.atan2(t.x-p.x,t.z-p.z);const A=p.K.anims.attack;p.once(A[p.ai++%A.length],Math.min(.75,.9/C.rate));
 later(.22/C.rate+.05,()=>{if(p.dead)return;if(C.range)shoot(p.x,p.z,p.face,{c:C.col,arrow:cls==='archer',dmg:C.dmg,v:cls==='archer'?24:17});else{slash(p.x,p.z,p.face,C.reach+.5,C.arc,C.col);for(const e of alive()){const d=Math.hypot(e.x-p.x,e.z-p.z);if(d<C.reach+e.r&&angD(Math.atan2(e.x-p.x,e.z-p.z),p.face)<C.arc)hurtFoe(e,C.dmg,e.x-p.x,e.z-p.z)}}})}
function aoe(x,z,r,d,c){ring(x,z,r,c,.45);fx(diskG,c,x,.1,z,.3,(m,u)=>{m.scale.setScalar(r*Math.min(1,u*2+.2));m.material.opacity=.45*(1-u)},.45);for(const e of alive())if(Math.hypot(e.x-x,e.z-z)<r+e.r)hurtFoe(e,d,e.x-x,e.z-z)}
function spell(){if(!G||paused)return;const p=G.p,C=p.C,k=C.sp[1];if(p.scd>0||p.dead)return;const t=near(p.x,p.z,16);p.scd=4;if(t)p.face=Math.atan2(t.x-p.x,t.z-p.z);p.once(p.K.anims.cast,.6);G.shake=.12;
 if(k==='nova'){later(.2,()=>aoe(p.x,p.z,6,C.dmg*2.2,C.col))}
 else if(k==='volley'){later(.2,()=>{for(let i=-3;i<=3;i++)shoot(p.x,p.z,p.face+i*.17,{c:C.col,arrow:cls==='archer',dmg:C.dmg*1.2,v:20})})}
 else if(k==='ball'){later(.25,()=>shoot(p.x,p.z,p.face,{c:'#ff8a3a',s:.62,dmg:C.dmg*1.6,boom:4.6,v:13,r:.8}))}
 else if(k==='vines'){const x=t?t.x:p.x+Math.sin(p.face)*5,z=t?t.z:p.z+Math.cos(p.face)*5;later(.25,()=>{aoe(x,z,4.6,C.dmg*1.6,'#59c135');for(const e of alive())if(Math.hypot(e.x-x,e.z-z)<4.6)e.root0=2;for(let i=0;i<14;i++){const a=rnd(0,TAU),r=Math.sqrt(Math.random())*4.4;const f=fx(vineG,i%2?'#59c135':'#37946e',x+Math.cos(a)*r,0,z+Math.sin(a)*r,2,(m,u)=>{m.scale.set(1,Math.max(.01,u<.1?u*10:u>.85?(1-u)*6.6:1),1);m.material.opacity=1});f.m.rotation.set(rnd(-.4,.4),0,rnd(-.4,.4))}})}
 else if(k==='rush'){for(let i=0;i<4;i++)later(i*.16,()=>{const e=near(p.x,p.z,9);if(!e||p.dead)return;const a=Math.atan2(e.x-p.x,e.z-p.z);p.face=a;p.x=e.x-Math.sin(a)*(e.r+1.1);p.z=e.z-Math.cos(a)*(e.r+1.1);p.inv=.3;p.at=.3;slash(p.x,p.z,a,3,1.2,C.col);bits(p.x,1,p.z,C.col,5);const A=p.K.anims.attack;p.once(A[i%A.length],.2);hurtFoe(e,C.dmg*1.7,e.x-p.x,e.z-p.z)})}}
function dodge(){if(!G||paused)return;const p=G.p;if(p.dcd>0||p.dead)return;const m=input();p.da=m.l>.1?Math.atan2(m.x,m.z):p.face;p.dash=.26;p.dcd=1;p.inv=.36;p.face=p.da;p.busy=0;p.once(p.K.anims.dodge,.34);bits(p.x,.3,p.z,'#a89a88',6)}

/* ---------- input ---------- */
function input(){let x=joy.x,z=joy.y;if(keys.KeyA||keys.ArrowLeft)x-=1;if(keys.KeyD||keys.ArrowRight)x+=1;if(keys.KeyW||keys.ArrowUp)z-=1;if(keys.KeyS||keys.ArrowDown)z+=1;const l=Math.hypot(x,z);return l>1?{x:x/l,z:z/l,l:1}:{x,z,l}}
addEventListener('keydown',e=>{keys[e.code]=true;if(paused)return;if(e.code==='Space'){e.preventDefault();dodge()}if(e.code==='Digit1'||e.code==='KeyQ')spell();if(e.code==='Escape')openMenu()});addEventListener('keyup',e=>keys[e.code]=false);
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;endJoy()});
cv.addEventListener('pointerdown',e=>{if(paused||joy.id!==null)return;joy.id=e.pointerId;joy.ox=e.clientX;joy.oy=e.clientY;try{cv.setPointerCapture(e.pointerId)}catch(_){}const j=$('joy');j.style.display='block';j.style.left=e.clientX+'px';j.style.top=e.clientY+'px';j.firstElementChild.style.transform=''});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==joy.id)return;let x=e.clientX-joy.ox,y=e.clientY-joy.oy;const l=Math.hypot(x,y),m=48;if(l>m){x*=m/l;y*=m/l}joy.x=l<8?0:x/m;joy.y=l<8?0:y/m;$('joy').firstElementChild.style.transform=`translate(${x}px,${y}px)`});
function endJoy(){joy.id=null;joy.x=joy.y=0;$('joy').style.display='none'}for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(e.pointerId===joy.id)endJoy()});
$('dashB').addEventListener('pointerdown',dodge);$('spB').addEventListener('pointerdown',spell);
for(const[b,f]of[['dashB',dodge],['spB',spell]])$(b).addEventListener('keydown',e=>{if(e.code==='Enter')f()});
function openMenu(){paused=true;endJoy();$('menu').classList.remove('hide');$('hud').classList.add('hide');$('resume')?.remove();if(G&&!G.p.dead&&!G.won){const b=document.createElement('button');b.id='resume';b.className='b';b.textContent='Resume';b.onclick=()=>{paused=false;$('menu').classList.add('hide');$('hud').classList.remove('hide')};$('go').after(b)}}
$('menuB').onclick=openMenu;$('go').onclick=start;$('gfx').onclick=()=>{gfx=gfx==='high'?'low':'high';pref.set('gfx',gfx);setGfx()};
function picks(){const b=$('picks');b.textContent='';for(const id in CLS){if(!heroCfg[id])continue;const e=document.createElement('button');e.textContent=CLS[id].n;e.style.setProperty('--c',CLS[id].col);e.setAttribute('aria-pressed',id===cls);e.onclick=()=>{cls=id;pref.set('cls',id);picks()};b.appendChild(e)}if(!heroCfg[cls])cls=Object.keys(heroCfg)[0]}

/* ---------- frame ---------- */
function walls(o,r){o.x=clamp(o.x,-HW+r,HW-r);o.z=clamp(o.z,-HD+r,HD-r);for(const s of solid){const dx=o.x-s.x,dz=o.z-s.z,d=Math.hypot(dx,dz)||.01,m=s.r+r;if(d<m){o.x=s.x+dx/d*m;o.z=s.z+dz/d*m}}}
function update(dt){const p=G.p;G.t+=dt;
 for(let i=G.delay.length-1;i>=0;i--)if((G.delay[i].t-=dt)<=0){const f=G.delay.splice(i,1)[0].f;f();if(paused)return}
 p.at-=dt;p.dcd-=dt;p.scd-=dt;p.inv-=dt;
 if(!p.dead){const m=input();if(p.dash>0){p.dash-=dt;p.x+=Math.sin(p.da)*20*dt;p.z+=Math.cos(p.da)*20*dt}else if(m.l>.08){const sl=p.busy>0?.55:1;p.x+=m.x*p.C.spd*sl*dt;p.z+=m.z*p.C.spd*sl*dt;if(!(p.busy>0))p.face=Math.atan2(m.x,m.z);p.loop(m.l<.5?p.K.anims.walk:p.K.anims.run,m.l<.5?1:p.C.spd/6)}else p.loop(p.K.anims.idle);walls(p,.7);if(p.dash<=0)heroAttack()}
 p.g.position.set(p.x,0,p.z);p.step(dt);
 for(let i=G.foes.length-1;i>=0;i--){const e=G.foes[i],D=e.D;
  if(e.dead){e.dt+=dt;if(e.k==='slime')e.root.scale.set(1+e.dt*3,Math.max(.02,1-e.dt*4),1+e.dt*3);if(e.dt>(e.k==='slime'?.28:1.5))e.g.position.y-=dt*1.6;e.step(dt);if(e.dt>(e.k==='slime'?.35:2.4)){e.free();G.foes.splice(i,1)}continue}
  if(e.sp>0){e.sp-=dt;if(e.k==='slime')e.root.scale.setScalar(clamp(1-e.sp/1.1,.05,1));e.step(dt);continue}
  const dx=p.x-e.x,dz=p.z-e.z,d=Math.hypot(dx,dz)||.01,far=D.range||D.reach+e.r*.4;e.cd-=dt;e.root0-=dt;let mv=0;
  if(e.wind>0){e.wind-=dt;if(e.wind<=0&&!p.dead){if(D.range)shoot(e.x,e.z,Math.atan2(p.x-e.x,p.z-e.z),{foe:1,c:'#c77dff',dmg:D.dmg,v:9.5,s:.32,life:2});else{if(D.boss){ring(e.x+Math.sin(e.face)*2,e.z+Math.cos(e.face)*2,2.8,'#ff6a4a',.35);G.shake=.2}if(Math.hypot(p.x-e.x,p.z-e.z)<far+.7)hurtP(D.dmg)}}}
  else if(!p.dead){if(!(e.busy>0)){e.face=Math.atan2(dx,dz)}
   if(d<far&&e.cd<=0&&!(e.busy>0)){e.cd=D.range?2.4:D.boss?1.9:1.5;e.wind=D.boss?.62:.45;e.once(D.atk,D.boss?1.15:.85)}
   else if(d>far*.9&&!(e.busy>0)&&e.root0<=0){mv=1;let vx=dx/d,vz=dz/d;for(const o of G.foes)if(o!==e&&!o.dead){const ax=e.x-o.x,az=e.z-o.z,q=Math.hypot(ax,az)||.01;if(q<e.r+o.r+.5){vx+=ax/q*.8;vz+=az/q*.8}}const hop=e.k==='slime'?Math.max(0,Math.sin(G.t*6+e.max+i))*1.6:1;e.x+=vx*D.spd*hop*dt;e.z+=vz*D.spd*hop*dt}}
  e.x+=e.kx*dt;e.z+=e.kz*dt;e.kx*=Math.exp(-9*dt);e.kz*=Math.exp(-9*dt);walls(e,e.r*.8);
  if(e.k==='slime'){const q=Math.sin(G.t*6+e.max+i),w=e.wind>0?.7:1;e.root.scale.set(1.05-q*.08+(1-w)*.4,(1+q*.13)*w,1.05-q*.08+(1-w)*.4);e.root.position.y=mv?Math.max(0,q)*.35:0}else e.loop(mv?(e.k==='rogue'?'Running_C':'Walking_D_Skeletons'):'Idle_Combat',mv?1.15:1);
  e.g.position.set(e.x,0,e.z);e.step(dt)}
 for(let i=G.shots.length-1;i>=0;i--){const s=G.shots[i],m=s.m;s.t+=dt;m.position.x+=Math.sin(s.a)*s.v*dt;m.position.z+=Math.cos(s.a)*s.v*dt;const x=m.position.x,z=m.position.z;let hit=s.t>s.life||Math.abs(x)>HW||Math.abs(z)>HD||solid.some(o=>Math.hypot(o.x-x,o.z-z)<o.r*.8);
  if(s.foe){if(Math.hypot(p.x-x,p.z-z)<.95&&p.inv<=0&&!p.dead){hurtP(s.dmg);hit=1}}else{const e=alive().find(e=>Math.hypot(e.x-x,e.z-z)<e.r+s.r);if(e){hit=1;if(!s.boom)hurtFoe(e,s.dmg,Math.sin(s.a),Math.cos(s.a))}}
  if(hit){if(s.boom){aoe(x,z,s.boom,s.dmg,s.c);bits(x,1.2,z,s.c,16);G.shake=.25}else bits(x,1.2,z,s.c,4);scene.remove(m);m.material.dispose();G.shots.splice(i,1)}}
 // waves
 if(!G.foes.length&&!p.dead&&!G.won){G.next-=dt;if(G.next<=0){if(++G.wave<WAVES.length){G.next=1;WAVES[G.wave].forEach(spawn);say(G.wave===2?'Final wave: Bone Warden':'Wave '+(G.wave+1)+' of '+WAVES.length)}else{G.won=1;G.wt=0;p.once(p.K.anims.cheer,2);say('Room cleared!',2.6);for(let i=0;i<4;i++)later(i*.25,()=>bits(0,1.4,-9.4,'#ffd84a',14));later(3.6,openMenu)}}}
 if(G.won&&lid){G.wt+=dt;lid.rotation.x=-1.7*Math.min(1,G.wt*1.6)}}
function visuals(dt){for(let i=G.fx.length-1;i>=0;i--){const f=G.fx[i];f.t+=dt;if(f.t>=f.dur){scene.remove(f.m);f.m.material.dispose();f.own?.dispose();G.fx.splice(i,1)}else f.step(f.m,f.t/f.dur,f)}
 const p=G.p;camT.lerp(V.set(clamp(p.x,-HW+7,HW-7),0,clamp(p.z,-HD+5,HD-4)),1-Math.exp(-6*dt));cam.position.copy(camT).add(camOff);if(G.shake>0){G.shake-=dt;cam.position.x+=rnd(-1,1)*G.shake*.7;cam.position.y+=rnd(-1,1)*G.shake*.7}cam.lookAt(camT.x,.8,camT.z);cam.updateMatrixWorld();
 sun.position.set(camT.x-7,18,camT.z+8);sun.target.position.copy(camT);heroLight.position.set(p.x,3.6,p.z+1);
 for(const f of flames){f.userData.t+=dt;const s=1+Math.sin(f.userData.t*13)*.16;f.scale.set(1,s,1)}torchL.forEach((l,i)=>l.intensity=60+Math.sin(G.t*11+i*2)*8);
 const w=innerWidth,h=innerHeight;for(let i=nums.length-1;i>=0;i--){const n=nums[i];n.t+=dt;if(n.t>.8){n.e.remove();nums.splice(i,1);continue}V.set(n.x,n.y+n.t*1.8,n.z).project(cam);n.e.style.transform=`translate(${(V.x+1)/2*w-12}px,${(1-V.y)/2*h}px)`;n.e.style.opacity=n.t>.5?1-(n.t-.5)/.3:1}
 $('hp').style.width=p.hp/p.max*100+'%';$('hpt').textContent=p.hp+' / '+p.max;$('dashB').lastElementChild.style.height=clamp(p.dcd,0,1)*100+'%';$('spB').lastElementChild.style.height=clamp(p.scd/4,0,1)*100+'%'}
let last=0,fc=0,ft=0;const manual=new URLSearchParams(location.search).has('manual');
function frame(t){if(!manual)requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||0);fc++;if(t-ft>500){$('fps').textContent=Math.round(fc*1000/(t-ft))+' fps';fc=0;ft=t}last=t;if(!G||paused)return;update(dt);if(G)visuals(dt);R.render(scene,cam)}
if(manual)window.__T={step(n,dt=1/60){for(let i=0;i<n&&!paused;i++){update(dt);visuals(dt)}},draw(){R.render(scene,cam);return R.info.render},get G(){return G},start,set cls(v){cls=v},keys,spell,dodge,scene,cam,get paused(){return paused}};
boot().then(()=>requestAnimationFrame(frame)).catch(e=>{console.error(e);$('info').textContent='The 3D models could not load. Check your connection and reload the page.'});
