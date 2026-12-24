// Gloomdelve 3D test room. Stands alone: it never reads or writes the main game's save.
import * as THREE from 'three';
import {GLTFLoader} from './lib/GLTFLoader.js';
import {clone as cloneSkin} from './lib/SkeletonUtils.js';
import {mergeGeometries} from './lib/BufferGeometryUtils.js';
import {masonry,ironGate,chain} from './stone.js?v=3';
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
// Weapons: k = piece name, m = melee reach or r = range, clips = attack animations. The first of each is the one the hero is modelled with.
const W=(k,n,o)=>({k,n,...o}),H1=['1H_Melee_Attack_Slice_Diagonal','1H_Melee_Attack_Chop','1H_Melee_Attack_Slice_Horizontal'],H2=['2H_Melee_Attack_Chop','2H_Melee_Attack_Slice','2H_Melee_Attack_Spin'],CS=['Spellcast_Shoot'];
const GEAR={
 berserker:{w:[W('axe','Battle Axe',{m:3.6}),W('greatsword','Greatsword',{m:4.2,rt:.8,x:1.3})],a:[['hide','Beast Hide'],['chain','Chainmail']],o:'totem'},
 paladin:{w:[W('sword','Longsword',{m:3.3}),W('mace','Flanged Mace',{m:3.1,x:1.1})],a:[['plate','Plate Cuirass'],['brig','Brigandine']],keepL:1},
 assassin:{w:[W('daggers','Twin Daggers',{m:2.8}),W('taxe','Throwing Axes',{r:9,shot:'axe',rt:.7,x:1.5,clips:['Dualwield_Melee_Attack_Chop']})],a:[['garb','Assassin Garb'],['shade','Shadow Cloak']],o:'vial'},
 archer:{w:[W('bow','Hunting Bow',{r:13,shot:'arrow'}),W('xbow','Crossbow',{r:14,shot:'arrow',rt:.7,x:1.6,clips:['1H_Ranged_Shoot']})],a:[['jerk','Leather Jerkin'],['stud','Studded Vest']]},
 mage:{w:[W('staff','Oak Staff',{r:12}),W('wand','Ember Wand',{r:11,rt:1.4,x:.7,c:'#ff8a3a'}),W('scythe','Reaper Scythe',{m:4,x:1.4,clips:H2.slice(0,2)}),W('orb','Crystal Orb',{r:11,x:.5,tri:1,c:'#b07aff'})],a:[['silk','Silk Robe'],['ward','Warded Robe'],['myst','Mystic Vestments']],o:'tome',oOff:{scythe:1}},
 necro:{w:[W('skstaff','Skull Staff',{r:12}),W('scepter','Bone Scepter',{r:12}),W('sickle','Reaping Sickle',{m:3,rt:1.4,clips:H1}),W('bwand','Rib Wand',{r:11,rt:1.4,x:.7})],a:[['shroud','Grave Shroud'],['bonem','Bone Mail'],['lichv','Lich Vestments']],o:'phyl'},
 monk:{w:[W('wraps','Hand Wraps',{m:2.7}),W('fistb','Tiger Claws',{m:3,rt:.85,x:1.25}),W('qstaff','Quarterstaff',{m:4,rt:.6,x:1.9,clips:H2,idle:'2H_Melee_Idle'})],a:[['gi','Monk Gi'],['sash','Silk Sash']]},
 druid:{w:[W('wstaff','Gnarled Staff',{r:11}),W('whip','Thorn Whip',{m:4.4,clips:['1H_Melee_Attack_Slice_Horizontal','1H_Melee_Attack_Slice_Diagonal']})],a:[['leafm','Leafweave Robe'],['barkm','Barkskin Mantle']],o:'idol'}};
const RAR=[['Common','#c8bfae'],['Magic','#5bb0f5'],['Rare','#f0d840'],['Epic','#9a7cff'],['Legendary','#ff8a2a'],['Mythic','#f04aa8'],['Relic','#3ef0d0']];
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
scene.add(new THREE.HemisphereLight('#8f9cd8','#3a261e',.95));
const sun=new THREE.DirectionalLight('#c9c8f0',1.0);sun.position.set(-7,18,8);scene.add(sun,sun.target);
Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:46});sun.shadow.bias=-.0012;sun.shadow.normalBias=.04;
const heroLight=new THREE.PointLight('#ffc98a',22,11,1.8);scene.add(heroLight);
const cold=[],torchL=[],TORCH=[]; // TORCH: every flame in the room. A few real lights follow the hero to the nearest ones, so phones cope.
function setGfx(){const hi=gfx==='high';R.setPixelRatio(Math.min(devicePixelRatio,hi?2:1.1));sun.castShadow=hi;sun.shadow.mapSize.set(1024,1024);cold.forEach(l=>l.visible=hi);$('gfx').textContent='Graphics: '+(hi?'High':'Low');resize()}
function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;const k=w<h?1.36:h<480?.95:1.05;camOff.set(0,15.2*k,12*k);scene.fog.near=30*k;scene.fog.far=58*k;cam.updateProjectionMatrix()}
addEventListener('resize',resize);

/* ---------- models ---------- */
const L=new GLTFLoader(),load=u=>L.loadAsync('./models/'+u+'?v=3');
let dung={},foeSrc={},foeClips={},gear={},heroCfg={},heroSrc={},heroClips={};
const byName=a=>Object.fromEntries(a.map(c=>[c.name,c]));
async function boot(){
 const parts=['dungeon','sk_minion','sk_rogue','sk_mage','sk_warrior','sk_anims','sk_gear'];let done=0;
 const tick=()=>{$('info').textContent='Loading models… '+Math.round(++done/(parts.length+2)*100)+'%'};
 const [d,m,r,g,w,an,ge]=await Promise.all(parts.map(p=>load(p+'.glb').then(x=>{tick();return x})));
 for(const o of[...d.scene.children])dung[o.name]=o;Object.assign(foeSrc,{sk_minion:m.scene,sk_rogue:r.scene,sk_mage:g.scene,sk_warrior:w.scene});
 foeClips=byName(an.animations);for(const o of[...ge.scene.children])gear[o.name]=o;
 heroCfg=await fetch('./models/heroes/heroes.json?v=3').then(r=>r.json());tick();
 heroClips=byName((await load('heroes/anims.glb')).animations);gearCfg=await fetch('./models/gear/gear.json?v=3').then(r=>r.json());tierSrc=(await load('gear/tiers.glb')).scene;tick();
 buildRoom();picks();$('info').textContent='Pick a class and gear, then clear three waves to open the chest.';$('info').className='ok';$('go').disabled=false;await show()}
async function hero(id){if(!heroSrc[id])heroSrc[id]=(await load('heroes/'+heroCfg[id].file)).scene;return cloneSkin(heroSrc[id])}
const solid=[]; // circles things bump into: x,z,r
function inst(name,list){if(!list.length)return;const src=dung[name];src.updateMatrixWorld(true);const g=[];let mat;src.traverse(o=>{if(o.isMesh){const q=o.geometry.clone().applyMatrix4(o.matrixWorld);g.push(q);mat=o.material}});
 const geo=g.length>1?mergeGeometries(g):g[0],im=new THREE.InstancedMesh(geo,mat,list.length),o=new THREE.Object3D();
 list.forEach((t,i)=>{o.position.set(t[0],t[3]||0,t[1]);o.rotation.set(0,t[2]||0,0);o.scale.setScalar(t[4]||1);o.updateMatrix();im.setMatrixAt(i,o.matrix)});
 im.receiveShadow=true;im.castShadow=!name.startsWith('floor');im.frustumCulled=false;scene.add(im)}
let chest,lid,gate;const rnd2=(rr,a,b)=>a+rr()*(b-a);
const runeG=(()=>{const g=[],b=(x,y,w,h,r)=>{const p=new THREE.PlaneGeometry(w,h);p.rotateZ(r);p.translate(x,y,0);g.push(p)};b(0,0,.06,.6,0);b(.1,.16,.06,.3,-.8);b(-.1,.0,.06,.3,.8);b(.1,-.17,.06,.26,.8);return mergeGeometries(g)})();
// two worn stone guardians: the paladin and berserker models, frozen and turned to stone
async function statues(){try{for(const[id,x,cl]of[['paladin',-7.2,'Blocking'],['berserker',7.2,'2H_Melee_Idle']]){const r=await hero(id),m=new THREE.AnimationMixer(r);m.clipAction(heroClips[cl]).play();m.setTime(.4);const mat=new THREE.MeshStandardMaterial({color:'#75716b',roughness:.95,flatShading:true});r.traverse(o=>{if(o.isMesh){o.material=mat;o.castShadow=true;o.frustumCulled=false}});r.scale.setScalar(1.12);r.position.set(x,.62,-HD+.55);scene.add(r)}}catch(e){console.warn(e)}}
function buildRoom(){
  {let q;dung.barrel_large.traverse(o=>{if(o.isMesh)q=o.material});q.color.set('#b8a894')}
 const B={},add=(n,...t)=>(B[n]=B[n]||[]).push(t);let seed=7;const rr=()=>(seed=(seed*16807)%2147483647)/2147483647;
 cobble(rr);
 const M=masonry(rr);
 // back wall with the gate in the middle and a statue niche on each side
 M.wall('x',-HD,-HW-.6,HW+.6,1,{holes:[[-2,2,3.4],[-8.7,-5.7,3.3],[5.7,8.7,3.3]]});
 for(const x of[-7.2,7.2]){M.wall('x',-HD-1.1,x-1.6,x+1.6,1,{h:[.95,.8,.9,.75]});for(const k of[-1,1])M.block(x+k*1.72,1.7,-HD+.12,.55,3.4,.6,{moss:.4});M.block(x,3.55,-HD+.15,4.2,.5,.75);M.moss(x,3.8,-HD+.5,4,0,1,16);M.block(x,.2,-HD+.55,2.3,.4,1.9);M.block(x,.5,-HD+.5,1.9,.24,1.6);solid.push({x,z:-HD+.5,r:1.25})}
 M.wall('z',-HW,-HD,HD+1.4,1);M.wall('z',HW,-HD,HD+1.4,-1);
 // arch
 for(const k of[-1,1])for(let i=0;i<4;i++)M.block(k*2.3,.36+i*.62,-HD+.2,.72+rr()*.12,.6,.9,{moss:.3});
 for(let i=0;i<9;i++){const a=Math.PI*(i+.5)/9;M.block(Math.cos(a)*2.28,2.45+Math.sin(a)*1.5,-HD+.2,.66,.74,.92,{rz:a-Math.PI/2,j:.03,moss:.35})}
 M.block(0,4.05,-HD+.34,.9,.95,.9,{j:.02});M.moss(0,3.7,-HD+.75,4.4,0,1,20);for(const x of[-2.7,2.6])M.vine(x,3.7,-HD+.7,0,1,2.9);
 for(let i=0;i<13;i++){const side=i%3;side===0?M.vine(rnd2(rr,-16,16),4.4,-HD+.1,0,1,1+rr()*2.4):M.vine((side===1?-1:1)*(HW-.05),4.4,rnd2(rr,-10,10),side===1?1:-1,0,1+rr()*2.4)}
 // corner and half pillars set into the walls
 for(const x of[-HW+.2,HW-.2])for(const z of[-HD+.2,-5,1,7])M.pillar(x,z,1.05,4.6);for(const x of[-12.2,12.2])M.pillar(x,-HD+.1,1.05,4.6);
 // broken kerb along the open front
 for(let x=-HW+.6;x<HW;x+=1.1+rr()*.8)if(rr()<.8)M.block(x,.10+rr()*.1,HD+1.2,.9+rr()*.5,.45+rr()*.4,.8,{ry:(rr()-.5)*.4});
 // fallen stones and moss on the floor
 for(let i=0;i<34;i++){const e=rr()<.5,x=e?(rr()<.5?-1:1)*(HW-1.2-rr()*2.4):rnd2(rr,-HW+2,HW-2),z=e?rnd2(rr,-HD+1,HD):-HD+1.3+rr()*1.2;if(Math.abs(x)<2.6&&z<-6)continue;const q=.18+rr()*.36;M.block(x,q*.35,z,q*1.4,q,q*1.1,{ry:rr()*3,rz:rr()*.4,moss:.4})}
 for(let i=0;i<420;i++){const e=rr();const x=e<.6?(rr()<.5?-1:1)*(HW-.3-rr()**2*4):rnd2(rr,-HW,HW),z=e<.6?rnd2(rr,-HD,HD):-HD+.4+rr()**2*3;M.cube(x,.03,z,.07+rr()*.12,M.GREEN[Math.floor(rr()*4)],.05+rr()*.07)}
 for(const[x,z]of[[-9,-3.5],[9,-3.5],[-9,5],[9,5]]){M.pillar(x,z);solid.push({x,z,r:1.25})}
 M.build(scene);
 const ironMat=new THREE.MeshStandardMaterial({color:'#4c443e',roughness:.5,metalness:.35});gate=new THREE.Mesh(ironGate(3.8,3.7),ironMat);gate.position.set(0,.05,-HD-.15);gate.castShadow=true;scene.add(gate);
 for(const[x,z,n]of[[2.95,-HD+.75,15],[-15,-HD+.4,12],[14.9,-HD+.4,17]]){const c=new THREE.Mesh(chain(n),ironMat);c.position.set(x,4.3,z);scene.add(c)}
 {const back=new THREE.Mesh(new THREE.PlaneGeometry(4.4,4.4),new THREE.MeshBasicMaterial({map:glowT,color:'#3a1604',fog:false}));back.position.set(0,1.7,-HD-1.6);scene.add(back)}
 // carved rune on the keystone
 {const p=new THREE.Mesh(runeG,new THREE.MeshBasicMaterial({color:'#ffb45a',toneMapped:false}));p.position.set(0,4.05,-HD+.82);scene.add(p)}
 statues();
 // torches: along every wall, on every pillar, and standing braziers along the open front
 const wt=(x,z,r)=>{add('torch_mounted',x,z,r,2.1);flame(x+Math.sin(r)*.44,z+Math.cos(r)*.44,2.95,1,Math.sin(r),Math.cos(r))};
 for(const x of[-16,-10,-3.55,3.95,10,16])wt(x,-HD+.12,0);
 for(const z of[-8,-2,4,10]){wt(-HW+.12,z,Math.PI/2);wt(HW-.12,z,-Math.PI/2)}
 const P=(n,x,z,r,rad,s)=>{add(n,x,z,r,0,s);solid.push({x,z,r:rad})};
 P('barrel_large',-16.4,-10.4,0,1);P('barrel_small_stack',-13.6,-10.9,.2,.9);P('crates_stacked',16,-10.2,.4,1.4);P('crates_stacked',-16.2,9.6,2.2,1.4);P('barrel_large',16.6,9.8,1,1);P('table_medium_broken',13.4,-9.6,.5,1.3);
 for(const[x,z]of[[-9,-3.5],[9,-3.5],[-9,5],[9,5]]){for(const k of[-1,1])wt(x+k*.76,z,k*Math.PI/2);wt(x,z+.76,0)}
 for(const x of[-13,-4.5,4.5,13]){brazier(x,HD-1);solid.push({x,z:HD-1,r:.7})}
 add('candle_triple',-15,8,1);add('candle_triple',13.3,-8.2,1,0);add('coin_stack_small',2.6,-9.6,0);add('coin_stack_small',-2.8,-10,1);
 for(const n in B)inst(n,B[n]);finishFlames();
 chest=dung.chest_gold;chest.position.set(0,0,-9.6);chest.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}if(/lid/.test(o.name))lid=o});scene.add(chest);solid.push({x:0,z:-9.6,r:1.1});
 for(let i=0;i<5;i++){const l=new THREE.PointLight('#ffa050',0,11,1.6);scene.add(l);torchL.push({l,at:null,k:0})}for(const x of[-7.2,7.2]){const l=new THREE.PointLight('#5fa8ff',16,6,1.6);l.position.set(x,3.2,-HD+2.2);scene.add(l);cold.push(l)}setGfx()}
// Blocky cobblestone floor. The 16x16 pixel stones are drawn here in code, with cracks and moss, then laid as slightly uneven cubes.
function cobble(rr){const N=8,PX=16,c=document.createElement('canvas');c.width=PX*N;c.height=PX;const g=c.getContext('2d');
 for(let v=0;v<N;v++){const pts=[],mossy=v>=5;for(let i=0;i<300&&pts.length<7;i++){const p=[rr()*PX,rr()*PX,.72+rr()*.34];if(pts.every(q=>{const dx=Math.min(Math.abs(p[0]-q[0]),PX-Math.abs(p[0]-q[0])),dy=Math.min(Math.abs(p[1]-q[1]),PX-Math.abs(p[1]-q[1]));return Math.hypot(dx,dy)>4.7}))pts.push(p)}
  for(let y=0;y<PX;y++)for(let x=0;x<PX;x++){let a=99,b=99,q=0;pts.forEach((p,i)=>{const dx=Math.min(Math.abs(x+.5-p[0]),PX-Math.abs(x+.5-p[0])),dy=Math.min(Math.abs(y+.5-p[1]),PX-Math.abs(y+.5-p[1])),d=Math.hypot(dx,dy*1.15);if(d<a){b=a;a=d;q=i}else if(d<b)b=d});
   const edge=b-a<.92,p=pts[q],dy=y+.5-p[1];let l=edge?.46:p[2]*(dy<-1.4?1.13:dy>1.6?.87:1);l*=.93+rr()*.14;let R0=150*l,G0=148*l,B0=156*l;if(mossy&&(edge?rr()<.7:rr()<(v-4)*.09)){R0=74+rr()*22;G0=104+rr()*34;B0=52+rr()*14;if(edge){R0*=.7;G0*=.7;B0*=.7}}
   g.fillStyle=`rgb(${R0|0},${G0|0},${B0|0})`;g.fillRect(v*PX+x,y,1,1)}}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestMipmapLinearFilter;t.anisotropy=4;
 const S=2,geos=[];for(let x=-HW+S/2;x<HW;x+=S)for(let z=-HD+S/2;z<HD+S;z+=S){const b=new THREE.BoxGeometry(S,.6,S),uv=b.attributes.uv,q=rr(),damp=Math.sin(x*.35)*Math.cos(z*.42+1)>.35,v=damp?(q<.75?5+Math.floor(rr()*3):Math.floor(rr()*5)):q<.1?5:Math.floor(rr()*5),rot=Math.floor(rr()*4);
  for(let i=0;i<uv.count;i++){let u=uv.getX(i),w=uv.getY(i);for(let k=0;k<rot;k++)[u,w]=[w,1-u];uv.setXY(i,(v+.002+u*.996)/N,w)}b.translate(x,-.3-(rr()<.22?.09:rr()*.03),z);geos.push(b)}
 const m=new THREE.Mesh(mergeGeometries(geos),new THREE.MeshStandardMaterial({map:t,color:'#a39a94',roughness:.95}));m.receiveShadow=true;scene.add(m)}
const ironM=new THREE.MeshStandardMaterial({color:'#3a3640',roughness:.6,flatShading:true});
function brazier(x,z){const g=new THREE.Group(),bowl=new THREE.Mesh(new THREE.CylinderGeometry(.62,.34,.42,8),ironM);bowl.position.y=1.05;g.add(bowl);const st=new THREE.Mesh(new THREE.CylinderGeometry(.10,.16,.95,6),ironM);st.position.y=.45;g.add(st);const ft=new THREE.Mesh(new THREE.CylinderGeometry(.42,.5,.14,8),ironM);ft.position.y=.07;g.add(ft);g.traverse(o=>o.castShadow=true);g.position.set(x,0,z);scene.add(g);flame(x,z,1.32,1.45)}
// Flames, their halo and the pool of light on the floor are each one instanced draw, however many torches there are.
const flameG=new THREE.OctahedronGeometry(.2,0);flameG.scale(.85,1.7,.85);flameG.translate(0,.2,0);let F1,F2,F3,F4;
const glowT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.42)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
function flame(x,z,y,s=1,nx=0,nz=0){TORCH.push({x,y,z,s,nx,nz,t:Math.random()*9})}
function finishFlames(){const add=(g,o)=>{const m=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({fog:false,toneMapped:false,...o}),TORCH.length);m.frustumCulled=false;scene.add(m);return m},A={transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,map:glowT};
 F1=add(flameG,{color:'#ff8a24'});F2=add(flameG,{color:'#fff0a0'});F3=add(new THREE.PlaneGeometry(1,1),{...A,color:'#ff7420',opacity:.38});F4=add(new THREE.PlaneGeometry(1,1),{...A,color:'#ff8c34',opacity:.24});const o=new THREE.Object3D();
 TORCH.forEach((f,i)=>{o.position.set(clamp(f.x,-HW+1.5,HW-1.5),.04,Math.max(f.z+.6,-HD+1.4));o.rotation.set(-Math.PI/2,0,0);o.scale.setScalar(8.5*f.s**.4);o.updateMatrix();F4.setMatrixAt(i,o.matrix)})}
const fo=new THREE.Object3D();
function flicker(dt){TORCH.forEach((f,i)=>{f.t+=dt;const a=1+Math.sin(f.t*13)*.13+Math.sin(f.t*23+2)*.08;fo.rotation.set(0,f.t*2,Math.sin(f.t*7)*.12);fo.position.set(f.x,f.y,f.z);fo.scale.set(f.s,f.s*a,f.s);fo.updateMatrix();F1.setMatrixAt(i,fo.matrix);fo.scale.set(f.s*.55,f.s*.62*a,f.s*.55);fo.position.z+=.06;fo.updateMatrix();F2.setMatrixAt(i,fo.matrix);fo.position.set(f.x,f.y+.25,f.z);fo.quaternion.copy(cam.quaternion);fo.scale.setScalar(2.2*f.s**.3*(.92+a*.1));fo.updateMatrix();F3.setMatrixAt(i,fo.matrix)});for(const m of[F1,F2,F3])m.instanceMatrix.needsUpdate=true;
 // hand the real lights to the torches nearest the hero, fading each one out before it moves
 const n=gfx==='high'?5:2,cx=camT.x,cz=camT.z,near=TORCH.map(f=>[Math.hypot(f.x-cx,f.z-cz-1),f]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(a=>a[1]);
 torchL.forEach((t,i)=>{t.l.visible=i<n;if(i>=n){t.at=null;return}if(!near.includes(t.at)){t.k-=dt*3;if(t.k<=0||!t.at){t.at=near.find(f=>!torchL.some(o=>o.at===f))||t.at;t.k=0;if(t.at)t.l.position.set(t.at.x+t.at.nx*1.5,Math.max(3,t.at.y+.3),t.at.z+t.at.nz*1.5)}}else t.k=Math.min(1,t.k+dt*3);if(t.at)t.l.intensity=34*t.k*(1+Math.sin(t.at.t*11)*.1)})}

/* ---------- gear: every weapon, armor and rarity changes the model ---------- */
const TX=new THREE.TextureLoader(),gearSrc={},pals={};let gearCfg,tierSrc;
const loadPal=u=>pals[u]||(pals[u]=TX.loadAsync('./models/gear/'+u+'.png?v=3').then(t=>{t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;return t}));
async function gearFor(id){return gearSrc[id]||(gearSrc[id]=(await load('gear/'+id+'.glb')).scene)}
const defLook=()=>({w:0,wr:0,a:0,ar:0});let looks={};try{looks=JSON.parse(pref.get('looks'))||{}}catch(e){}
const look=id=>{const l={...defLook(),...looks[id]},G0=GEAR[id];return{w:clamp(l.w|0,0,G0.w.length-1),wr:clamp(l.wr|0,0,6),a:clamp(l.a|0,0,G0.a.length-1),ar:clamp(l.ar|0,0,6)}};
// a glowing skin just outside the weapon
const shellMat=(c,o,w)=>{const m=new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.BackSide,toneMapped:false});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*'+w.toFixed(3)+';')};m.customProgramCacheKey=()=>'shell'+w;return m};
async function dress(root,id,L){const E=GEAR[id],w=E.w[L.w],arm=E.a[L.a][0],src=await gearFor(id),bones={},glow=[],spin=[],own=[];root.traverse(o=>{if(o.isBone||!o.isMesh)bones[o.name]=o});
 const bone=n=>bones[THREE.PropertyBinding.sanitizeNodeName(n)]||bones[n],wc=RAR[L.wr][1],ac=RAR[L.ar][1];const weapons=[];
 root.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh){const left=o.name.startsWith('Weapon_L');o.visible=L.w===0||(left&&!!E.keepL);if(o.visible)weapons.push(o)}});
 const put=(item,list)=>{for(const o of src.children){const[it,b]=o.userData.name?.split('|')||[];if(it!==item)continue;const m=o.clone();m.material=o.material.clone();m.castShadow=true;bone(b).add(m);own.push(m);list?.push(m)}};
 if(L.w)put(w.k,weapons);if(E.o&&!E.oOff?.[w.k])put(E.o,weapons);if(L.a)put(arm);
 // armor colours
 const body=[];root.traverse(o=>{if(o.isSkinnedMesh)body.push(o)});if(L.a){const n=id+'_'+arm,t=await loadPal(n),e=gearCfg.glow.includes(n)?await loadPal(n+'_g'):null;for(const b of body){b.material.map=t;if(e)b.material.emissiveMap=e}}
 // weapon rarity: glow that grows, and a bigger weapon at the top
 if(L.wr)for(const m of weapons){const s=new THREE.Mesh(m.geometry,shellMat(wc,[0,.28,.38,.48,.6,.72,.8][L.wr],[0,.028,.036,.046,.06,.07,.08][L.wr]));s.userData.fx=1;m.add(s);own.push(s);glow.push(s.material);if(L.wr>=4&&/handslot/.test(m.parent.name))m.scale.multiplyScalar(L.wr===4?1.08:L.wr===5?1.14:1.2)}
 // armor rarity: bands, shoulder crystals, then blades of light and halos
 if(L.ar){const mk=o=>new THREE.MeshStandardMaterial({color:ac,emissive:ac,emissiveIntensity:o,roughness:.35,flatShading:true}),solidM=mk(.75),lightM=new THREE.MeshBasicMaterial({color:ac,transparent:true,opacity:.82,toneMapped:false,side:THREE.DoubleSide});
  for(const o of tierSrc.children){const[t,b]=o.userData.name.split('|'),n=+t[1];if(n>L.ar||(n===2&&L.ar>2)||(n===5&&L.ar===6&&b==='head'))continue;const m=new THREE.Mesh(o.geometry,n>=4?lightM:solidM);m.castShadow=n<4;if(t==='t1'&&/^(mage|necro)$/.test(id)){m.scale.set(1,1.38,1.38);m.position.y=0}bone(b).add(m);own.push(m);if(n>=4)spin.push(m)}
  const rim=new THREE.Color(ac);for(const b of body){const k=.05+.05*L.ar;b.material.onBeforeCompile=s=>{s.uniforms.rimC={value:rim};s.uniforms.rimK={value:k*2.4};s.fragmentShader='uniform vec3 rimC;uniform float rimK;\n'+s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=rimC*rimK*pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.2);\n#include <opaque_fragment>')};b.material.customProgramCacheKey=()=>'rim'}}
 // ground ring for the top two tiers
 let rune=null;const top=Math.max(L.ar,L.wr);if(L.ar>=5){rune=new THREE.Group();const c=ac;for(const[g,o]of[[ringG,.34],[starG,.2]]){const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.scale.setScalar(L.ar===6?1.7:1.45);rune.add(m)}rune.position.y=.07}
 return{weapon:w,L,glow,spin,own,rune,wc,ac,top,hand:bone('handslot.r')}}

/* ---------- actors ---------- */
function prep(root){root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;o.material=o.material.clone()}});return root}
class Actor{constructor(root,clips,scale){this.root=root;this.g=new THREE.Group();this.g.add(root);root.scale.multiplyScalar(scale);scene.add(this.g);this.mats=[];root.traverse(o=>{if(o.isMesh&&!o.userData.fx)this.mats.push([o.material,o.material.emissive?.clone(),o.material.emissiveIntensity])});this.clips=clips;if(clips)this.mx=new THREE.AnimationMixer(root);this.face=0;this.fl=0}
 act(n){const c=this.clips?.[n];return c?this.mx.clipAction(c):null}
 loop(n,sp=1){if(this.busy>0||this.dead)return;const a=this.act(n);if(!a)return;a.timeScale=sp;if(this.cur===a)return;a.reset().setLoop(THREE.LoopRepeat).fadeIn(.14).play();this.cur?.fadeOut(.14);this.cur=a}
 once(n,dur,hold){const a=this.act(n);if(!a){this.busy=dur||.3;return}const len=a.getClip().duration;dur=dur||len;a.reset().setLoop(THREE.LoopOnce);a.clampWhenFinished=true;a.timeScale=len/dur;a.fadeIn(.06).play();if(this.cur&&this.cur!==a)this.cur.fadeOut(.06);this.cur=a;this.busy=hold?1e9:dur*.92}
 flash(){this.fl=.1;for(const[m]of this.mats)if(m.emissive){m.emissive.set('#ffffff');m.emissiveIntensity=.7}}
 step(dt){if(this.busy>0)this.busy-=dt;if(this.fl>0&&(this.fl-=dt)<=0)for(const[m,e,i]of this.mats)if(m.emissive){m.emissive.copy(e);m.emissiveIntensity=i}this.mx?.update(dt);let d=this.face-this.g.rotation.y;d=((d+Math.PI)%TAU+TAU)%TAU-Math.PI;this.g.rotation.y+=d*Math.min(1,dt*14)}
 free(){this.g.removeFromParent();this.mx?.stopAllAction();for(const[m]of this.mats)m.dispose();for(const m of this.fit?.own||[])m.material.dispose()}}
const slimeG=new THREE.SphereGeometry(.85,14,10);slimeG.translate(0,.7,0);const eyeG=new THREE.SphereGeometry(.11,8,6);
function slimeMesh(){const g=new THREE.Group(),b=new THREE.Mesh(slimeG,new THREE.MeshStandardMaterial({color:'#5fd36a',roughness:.25,emissive:'#0f4a22',emissiveIntensity:.6,flatShading:true}));b.castShadow=true;g.add(b);for(const x of[-.27,.27]){const e=new THREE.Mesh(eyeG,new THREE.MeshBasicMaterial({color:'#14201a'}));e.position.set(x,.95,.74);g.add(e)}return g}

/* ---------- state ---------- */
let G=null,cls=pref.get('cls')||'berserker',paused=true;if(!CLS[cls])cls='berserker';
const keys={},joy={id:null,ox:0,oy:0,x:0,y:0};
async function start(){const id=cls;$('go').disabled=true;$('go').textContent='Loading…';let root,fit;const L=look(id);try{root=prep(await hero(id));fit=await dress(root,id,L)}catch(e){console.error(e);$('info').textContent='That class could not load. Check your connection and try again.';$('go').disabled=false;$('go').textContent='Enter the room';return}
 if(G){G.p.free();if(G.p.fit.rune)scene.remove(G.p.fit.rune);G.foes.forEach(f=>f.free());G.shots.forEach(s=>scene.remove(s.m));G.fx.forEach(f=>{scene.remove(f.m);f.m.material.dispose()})}$('num').textContent='';nums.length=0;if(lid)lid.rotation.x=0;if(gate)gate.position.y=.05;
 const B0=CLS[id],w=fit.weapon,K=heroCfg[id],C={...B0,dmg:B0.dmg*(w.x||1)*(1+.12*L.wr),rate:B0.rate*(w.rt||1),range:w.r,reach:w.m,arc:B0.arc||1.1,hp:Math.round(B0.hp*(1+.1*L.ar)),shot:w.shot,tri:w.tri,fxc:L.wr?fit.wc:w.c||B0.col,atk:w.clips||K.anims.attack,idle:w.idle||K.anims.idle};
 const p=new Actor(root,heroClips,K.scale||1);Object.assign(p,{C,K,fit,hp:C.hp,max:C.hp,x:0,z:6,at:0,ai:0,dash:0,dcd:0,scd:0,inv:0,face:Math.PI});if(fit.rune)scene.add(fit.rune);
 G={p,foes:[],shots:[],fx:[],wave:-1,next:1.2,t:0,delay:[],emb:0};heroLight.color.set(fit.top>=5?(L.ar>=5?fit.ac:fit.wc):'#ffc98a').lerp(new THREE.Color('#ffc98a'),fit.top>=5?.45:0);
 $('cls').textContent=C.n;$('cls').style.color=C.col;$('spB').style.setProperty('--c',C.col);$('spB').firstElementChild.textContent=C.sp[0];
 $('menu').classList.add('hide');$('hud').classList.remove('hide');$('go').disabled=false;$('go').textContent='Enter the room';paused=false;cam.clearViewOffset();camT.set(0,0,5);say('Clear the room!',1.6)}
function say(t,d=1.8){const m=$('msg');m.textContent=t;m.style.opacity=1;clearTimeout(say.t);say.t=setTimeout(()=>m.style.opacity=0,d*1000)}
function spawn(k){const D=FOES[k];let a;if(k==='slime')a=new Actor(prep(slimeMesh()),null,1);else{const r=prep(cloneSkin(foeSrc[D.f]));r.traverse(o=>{if(/handslot/.test(o.name)){const g=D.gear[/r$/.test(o.name)?0:1];if(g){const w=gear[g].clone();w.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.castShadow=true}});o.add(w)}}});a=new Actor(r,foeClips,D.s)}
 let x,z,n=0;do{x=rnd(-HW+3,HW-3);z=rnd(-HD+4,HD-3)}while((Math.hypot(x-G.p.x,z-G.p.z)<7||solid.some(s=>Math.hypot(s.x-x,s.z-z)<s.r+1.2))&&++n<40);
 Object.assign(a,{k,D,x,z,hp:D.hp,max:D.hp,cd:rnd(.4,1.4),r:.75*D.s,sp:1.1,face:rnd(0,TAU),kx:0,kz:0,root0:0});if(D.f)a.once('Spawn_Ground_Skeletons',1.1);a.g.position.set(x,0,z);ring(x,z,1.6*D.s,k==='slime'?'#5fd36a':'#a26cff',.7);G.foes.push(a)}

/* ---------- effects ---------- */
const ringG=new THREE.RingGeometry(.86,1,40);ringG.rotateX(-Math.PI/2);const starG=(()=>{const p=[];for(let i=0;i<8;i++){const a=i*TAU*3/8,b=(i+1)*TAU*3/8,w=.025,nx=Math.cos((a+b)/2)*w,nz=Math.sin((a+b)/2)*w,A=[Math.cos(a)*.85,Math.sin(a)*.85],B=[Math.cos(b)*.85,Math.sin(b)*.85];p.push(A[0]-nx,0,A[1]-nz,A[0]+nx,0,A[1]+nz,B[0]+nx,0,B[1]+nz,A[0]-nx,0,A[1]-nz,B[0]+nx,0,B[1]+nz,B[0]-nx,0,B[1]-nz)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));return g})();const diskG=new THREE.CircleGeometry(1,36);diskG.rotateX(-Math.PI/2);const bitG=new THREE.TetrahedronGeometry(.16),ballG=new THREE.IcosahedronGeometry(1,1),vineG=new THREE.ConeGeometry(.16,1.7,5);vineG.translate(0,.85,0);
const fxMat=(c,o=1)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:THREE.DoubleSide});
function fx(geo,c,x,y,z,dur,step,o){const m=new THREE.Mesh(geo,fxMat(c,o));m.position.set(x,y,z);scene.add(m);const f={m,t:0,dur,step,o:o||1};step(m,0,f);G.fx.push(f);return f}
const ring=(x,z,r,c,d=.4)=>fx(ringG,c,x,.12,z,d,(m,u)=>{m.scale.setScalar(Math.max(.01,r*(.3+.7*u)));m.material.opacity=1-u});
const bits=(x,y,z,c,n=8)=>{for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(1.5,5),vy=rnd(2,6);fx(bitG,c,x,y,z,rnd(.35,.65),(m,u,f)=>{const t=f.t;m.position.set(x+Math.cos(a)*v*t,Math.max(.1,y+vy*t-11*t*t),z+Math.sin(a)*v*t);m.rotation.set(t*9,t*7,0);m.material.opacity=1-u*u})}};
function slash(x,z,a,r,arc,c){const g=new THREE.RingGeometry(r*.55,r,20,1,-arc,arc*2);g.rotateX(-Math.PI/2);const f=fx(g,c,x,1.1,z,.2,(m,u)=>{m.material.opacity=.75*(1-u)},.75);f.m.rotation.y=a-Math.PI/2;f.own=g}
const nums=[],V=new THREE.Vector3();function num(x,y,z,t,c){if(nums.length>28)nums.shift().e.remove();const e=document.createElement('b');e.textContent=t;e.style.color=c;$('num').appendChild(e);nums.push({e,x:x+rnd(-.4,.4),y,z,t:0})}

/* ---------- combat ---------- */
function shoot(x,z,a,o){const g=o.kind==='arrow'?arrowG:o.kind==='axe'?axeG:ballG,m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:o.c,toneMapped:false}));if(g===ballG)m.scale.setScalar(o.s||.28);m.position.set(x+Math.sin(a)*1.1,1.3,z+Math.cos(a)*1.1);m.rotation.y=a;const h=new THREE.Mesh(haloG,haloMat(o.c));h.scale.setScalar(g===ballG?4.2:1.5);h.quaternion.copy(cam.quaternion).premultiply(m.quaternion.clone().invert());m.add(h);scene.add(m);G.shots.push({m,h,a,t:0,v:o.v||16,foe:o.foe,dmg:o.dmg,r:o.r||.5,boom:o.boom,c:o.c,spin:o.kind==='axe',life:o.life||1.3})}
const haloG=new THREE.PlaneGeometry(1,1),haloC={},haloMat=c=>haloC[c]||(haloC[c]=new THREE.MeshBasicMaterial({color:c,map:glowT,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));
const axeG=new THREE.CylinderGeometry(.42,.42,.09,3);
const arrowG=new THREE.ConeGeometry(.12,1.1,5);arrowG.rotateX(Math.PI/2);
function hurtFoe(e,d,kx,kz){if(e.dead)return;const crit=Math.random()<.18;d=Math.round(d*rnd(.88,1.12)*(crit?1.8:1));e.hp-=d;e.flash();num(e.x,2.6*e.D.s,e.z,d+(crit?'!':''),crit?'#ffd84a':'#fff');bits(e.x,1.2,e.z,e.k==='slime'?'#5fd36a':'#e8dcc4',4);const h=Math.hypot(kx,kz)||1,k=e.D.boss?2:7;e.kx+=kx/h*k;e.kz+=kz/h*k;
 if(e.hp<=0){e.dead=1;e.dt=0;e.busy=0;e.clips?e.once('Death_C_Skeletons',.9,1):0;bits(e.x,1,e.z,e.k==='slime'?'#5fd36a':'#e8dcc4',12)}else if(e.clips&&!e.D.boss&&!(e.wind>0)){e.once('Hit_A',.32)}}
function hurtP(d){const p=G.p;if(p.inv>0||p.dead)return;p.hp-=d;p.flash();p.inv=.35;num(p.x,2.9,p.z,'-'+d,'#ff7a6a');G.shake=.25;if(p.hp<=0){p.hp=0;p.busy=0;p.once(p.K.anims.death,1.1,1);p.dead=1;say('You fell. Try again!',2.4);later(2.2,openMenu)}}
const later=(t,f)=>G.delay.push({t,f});
const alive=()=>G.foes.filter(e=>!e.dead&&e.sp<=0);
const near=(x,z,r)=>{let b=null,bd=r;for(const e of alive()){const d=Math.hypot(e.x-x,e.z-z)-e.r;if(d<bd){bd=d;b=e}}return b};
const angD=(a,b)=>Math.abs(((a-b+Math.PI)%TAU+TAU)%TAU-Math.PI);
function heroAttack(){const p=G.p,C=p.C,t=near(p.x,p.z,C.range||C.reach);if(!t||p.at>0)return;p.at=1/C.rate;p.face=Math.atan2(t.x-p.x,t.z-p.z);const A=C.atk;p.once(A[p.ai++%A.length],Math.min(.75,.9/C.rate));
 later(.22/C.rate+.05,()=>{if(p.dead)return;if(C.range)for(const o of C.tri?[-.2,0,.2]:[0])shoot(p.x,p.z,p.face+o,{c:C.fxc,kind:C.shot,dmg:C.dmg,v:C.shot==='arrow'?24:17});else{slash(p.x,p.z,p.face,C.reach+.5,C.arc,C.fxc);if(p.fit.L.wr>=4)bits(p.x+Math.sin(p.face)*C.reach*.7,1.1,p.z+Math.cos(p.face)*C.reach*.7,C.fxc,6);for(const e of alive()){const d=Math.hypot(e.x-p.x,e.z-p.z);if(d<C.reach+e.r&&angD(Math.atan2(e.x-p.x,e.z-p.z),p.face)<C.arc)hurtFoe(e,C.dmg,e.x-p.x,e.z-p.z)}}})}
function aoe(x,z,r,d,c){ring(x,z,r,c,.45);fx(diskG,c,x,.1,z,.3,(m,u)=>{m.scale.setScalar(r*Math.min(1,u*2+.2));m.material.opacity=.45*(1-u)},.45);for(const e of alive())if(Math.hypot(e.x-x,e.z-z)<r+e.r)hurtFoe(e,d,e.x-x,e.z-z)}
function spell(){if(!G||paused)return;const p=G.p,C=p.C,k=C.sp[1];if(p.scd>0||p.dead)return;const t=near(p.x,p.z,16);p.scd=4;if(t)p.face=Math.atan2(t.x-p.x,t.z-p.z);p.once(p.K.anims.cast,.6);G.shake=.12;
 if(k==='nova'){later(.2,()=>aoe(p.x,p.z,6,C.dmg*2.2,C.col))}
 else if(k==='volley'){later(.2,()=>{for(let i=-3;i<=3;i++)shoot(p.x,p.z,p.face+i*.17,{c:C.col,kind:C.shot,dmg:C.dmg*1.2,v:20})})}
 else if(k==='ball'){later(.25,()=>shoot(p.x,p.z,p.face,{c:'#ff8a3a',s:.62,dmg:C.dmg*1.6,boom:4.6,v:13,r:.8}))}
 else if(k==='vines'){const x=t?t.x:p.x+Math.sin(p.face)*5,z=t?t.z:p.z+Math.cos(p.face)*5;later(.25,()=>{aoe(x,z,4.6,C.dmg*1.6,'#59c135');for(const e of alive())if(Math.hypot(e.x-x,e.z-z)<4.6)e.root0=2;for(let i=0;i<14;i++){const a=rnd(0,TAU),r=Math.sqrt(Math.random())*4.4;const f=fx(vineG,i%2?'#59c135':'#37946e',x+Math.cos(a)*r,0,z+Math.sin(a)*r,2,(m,u)=>{m.scale.set(1,Math.max(.01,u<.1?u*10:u>.85?(1-u)*6.6:1),1);m.material.opacity=1});f.m.rotation.set(rnd(-.4,.4),0,rnd(-.4,.4))}})}
 else if(k==='rush'){for(let i=0;i<4;i++)later(i*.16,()=>{const e=near(p.x,p.z,9);if(!e||p.dead)return;const a=Math.atan2(e.x-p.x,e.z-p.z);p.face=a;p.x=e.x-Math.sin(a)*(e.r+1.1);p.z=e.z-Math.cos(a)*(e.r+1.1);p.inv=.3;p.at=.3;slash(p.x,p.z,a,3,1.2,C.col);bits(p.x,1,p.z,C.col,5);p.once(C.atk[i%C.atk.length],.2);hurtFoe(e,C.dmg*1.7,e.x-p.x,e.z-p.z)})}}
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
function picks(){const b=$('picks');b.textContent='';if(!heroCfg[cls])cls=Object.keys(heroCfg)[0];for(const id in CLS){if(!heroCfg[id])continue;const e=document.createElement('button');e.textContent=CLS[id].n;e.style.setProperty('--c',CLS[id].col);e.setAttribute('aria-pressed',id===cls);e.onclick=()=>{cls=id;pref.set('cls',id);picks();show()};b.appendChild(e)}gearUI()}
function gearUI(){const L=look(cls),E=GEAR[cls],set=(k,v)=>{looks[cls]={...look(cls),[k]:v};pref.set('looks',JSON.stringify(looks));gearUI();show(k[0]==='w')};
 for(const[box,k,rk,list,name]of[['wBox','w','wr',E.w.map(x=>x.n),'Weapon'],['aBox','a','ar',E.a.map(x=>x[1]),'Armor']]){const b=$(box);b.textContent='';const h=document.createElement('div');h.className='gl';h.textContent=name+': ';const q=document.createElement('b');q.textContent=RAR[L[rk]][0]+' '+list[L[k]];q.style.color=RAR[L[rk]][1];h.appendChild(q);b.appendChild(h);
  const r1=document.createElement('div');r1.className='chips';list.forEach((n,i)=>{const e=document.createElement('button');e.textContent=n;e.setAttribute('aria-pressed',i===L[k]);e.onclick=()=>set(k,i);r1.appendChild(e)});b.appendChild(r1);
  const r2=document.createElement('div');r2.className='rar';RAR.forEach(([n,c],i)=>{const e=document.createElement('button');e.title=n;e.setAttribute('aria-label',name+' rarity '+n);e.style.setProperty('--c',c);e.setAttribute('aria-pressed',i===L[rk]);e.onclick=()=>set(rk,i);r2.appendChild(e)});b.appendChild(r2)}}

/* ---------- frame ---------- */
function walls(o,r){o.x=clamp(o.x,-HW+r,HW-r);o.z=clamp(o.z,-HD+r,HD-r);for(const s of solid){const dx=o.x-s.x,dz=o.z-s.z,d=Math.hypot(dx,dz)||.01,m=s.r+r;if(d<m){o.x=s.x+dx/d*m;o.z=s.z+dz/d*m}}}
function update(dt){const p=G.p;G.t+=dt;
 for(let i=G.delay.length-1;i>=0;i--)if((G.delay[i].t-=dt)<=0){const f=G.delay.splice(i,1)[0].f;f();if(paused)return}
 p.at-=dt;p.dcd-=dt;p.scd-=dt;p.inv-=dt;
 if(!p.dead){const m=input();if(p.dash>0){p.dash-=dt;p.x+=Math.sin(p.da)*20*dt;p.z+=Math.cos(p.da)*20*dt}else if(m.l>.08){const sl=p.busy>0?.55:1;p.x+=m.x*p.C.spd*sl*dt;p.z+=m.z*p.C.spd*sl*dt;if(!(p.busy>0))p.face=Math.atan2(m.x,m.z);p.loop(m.l<.5?p.K.anims.walk:p.K.anims.run,m.l<.5?1:p.C.spd/6)}else p.loop(p.C.idle);walls(p,.7);if(p.dash<=0)heroAttack()}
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
 for(let i=G.shots.length-1;i>=0;i--){const s=G.shots[i],m=s.m;s.t+=dt;if(s.spin){m.rotation.y+=dt*22;s.h.quaternion.copy(cam.quaternion).premultiply(m.quaternion.clone().invert())}m.position.x+=Math.sin(s.a)*s.v*dt;m.position.z+=Math.cos(s.a)*s.v*dt;const x=m.position.x,z=m.position.z;let hit=s.t>s.life||Math.abs(x)>HW||Math.abs(z)>HD||solid.some(o=>Math.hypot(o.x-x,o.z-z)<o.r*.8);
  if(s.foe){if(Math.hypot(p.x-x,p.z-z)<.95&&p.inv<=0&&!p.dead){hurtP(s.dmg);hit=1}}else{const e=alive().find(e=>Math.hypot(e.x-x,e.z-z)<e.r+s.r);if(e){hit=1;if(!s.boom)hurtFoe(e,s.dmg,Math.sin(s.a),Math.cos(s.a))}}
  if(hit){if(s.boom){aoe(x,z,s.boom,s.dmg,s.c);bits(x,1.2,z,s.c,16);G.shake=.25}else bits(x,1.2,z,s.c,4);scene.remove(m);m.material.dispose();G.shots.splice(i,1)}}
 // waves
 if(!G.foes.length&&!p.dead&&!G.won){G.next-=dt;if(G.next<=0){if(++G.wave<WAVES.length){G.next=1;WAVES[G.wave].forEach(spawn);say(G.wave===2?'Final wave: Bone Warden':'Wave '+(G.wave+1)+' of '+WAVES.length)}else{G.won=1;G.wt=0;p.once(p.K.anims.cheer,2);say('Room cleared! The gate opens',2.6);for(let i=0;i<4;i++)later(i*.25,()=>bits(0,1.4,-9.4,'#ffd84a',14));later(3.6,openMenu)}}}
 if(G.won&&lid){G.wt+=dt;lid.rotation.x=-1.7*Math.min(1,G.wt*1.6);gate.position.y=.05+3.3*Math.min(1,Math.max(0,G.wt-.5)*.5)}}
function visuals(dt){for(let i=G.fx.length-1;i>=0;i--){const f=G.fx[i];f.t+=dt;if(f.t>=f.dur){scene.remove(f.m);f.m.material.dispose();f.own?.dispose();G.fx.splice(i,1)}else f.step(f.m,f.t/f.dur,f)}
 const p=G.p;camT.lerp(V.set(clamp(p.x,-HW+7,HW-7),0,clamp(p.z,-HD+5,HD-4)),1-Math.exp(-6*dt));cam.position.copy(camT).add(camOff);if(G.shake>0){G.shake-=dt;cam.position.x+=rnd(-1,1)*G.shake*.7;cam.position.y+=rnd(-1,1)*G.shake*.7}cam.lookAt(camT.x,.8,camT.z);cam.updateMatrixWorld();
 sun.position.set(camT.x-7,18,camT.z+8);sun.target.position.copy(camT);heroLight.position.set(p.x,3.6,p.z+1);
 flicker(dt);aura(p.fit,G.t,dt,p.x,p.z,bits);
 const w=innerWidth,h=innerHeight;for(let i=nums.length-1;i>=0;i--){const n=nums[i];n.t+=dt;if(n.t>.8){n.e.remove();nums.splice(i,1);continue}V.set(n.x,n.y+n.t*1.8,n.z).project(cam);n.e.style.transform=`translate(${(V.x+1)/2*w-12}px,${(1-V.y)/2*h}px)`;n.e.style.opacity=n.t>.5?1-(n.t-.5)/.3:1}
 $('hp').style.width=p.hp/p.max*100+'%';$('hpt').textContent=p.hp+' / '+p.max;$('dashB').lastElementChild.style.height=clamp(p.dcd,0,1)*100+'%';$('spB').lastElementChild.style.height=clamp(p.scd/4,0,1)*100+'%'}
// moving parts of the gear: pulsing glow, hovering blades, turning ground ring, embers
const HV=new THREE.Vector3();let embT=0;
function aura(F,t,dt,x,z,emit){if(!F)return;const k=1+Math.sin(t*4)*.16;for(const m of F.glow){m.userData.o??=m.opacity;m.opacity=m.userData.o*k}F.spin.forEach((m,i)=>{m.position.y=Math.sin(t*2.4+i*.8)*.045;m.material.opacity=.74+Math.sin(t*3+i)*.14});if(F.rune){F.rune.position.x=x;F.rune.position.z=z;F.rune.rotation.y=t*.7}
 if(emit&&(embT-=dt)<=0){embT=.09;if(F.L.wr>=3&&F.L.wr){F.hand.getWorldPosition(HV);ember(HV.x,HV.y+.2,HV.z,F.wc)}if(F.L.ar>=4)ember(x,rnd(.4,1.8),z,F.ac)}}
function ember(x,y,z,c){const a=rnd(0,TAU),r=rnd(.1,.6);fx(bitG,c,x+Math.cos(a)*r,y,z+Math.sin(a)*r,rnd(.5,.9),(m,u,f)=>{m.position.y=y+f.t*1.5;m.rotation.set(f.t*5,f.t*4,0);m.scale.setScalar(.6*(1-u)+.05);m.material.opacity=1-u})}

/* ---------- menu preview: the hero turns on a plinth and shows each change at once ---------- */
const pvS=new THREE.Scene();pvS.background=new THREE.Color('#0f0b0b');pvS.add(new THREE.HemisphereLight('#aab4e8','#5a3a26',1.3));{const a=new THREE.DirectionalLight('#ffd2a0',2.4);a.position.set(3,5,5);const b=new THREE.DirectionalLight('#6aa0ff',1.6);b.position.set(-5,4,-3);pvS.add(a,b);const pl=masonry(((s)=>()=>(s=(s*16807)%2147483647)/2147483647)(11));for(let i=0;i<9;i++){const q=i*TAU/9;pl.block(Math.cos(q)*1.25,-.2,Math.sin(q)*1.25,.95,.4,.9,{ry:-q})}pl.block(0,-.21,0,1.9,.4,1.9);pl.moss(0,0,1.55,2.2,0,1,14);for(let x=-7;x<8;x+=2)for(let y=0;y<5;y++)pl.block(x+(y%2),y*1.0-.2,-4.4,1.95,.95,1,{moss:.3});pl.build(pvS)}
let PV=null,pvN=0,pvT=0;
async function show(hit){const id=cls,n=++pvN;try{const r=prep(await hero(id)),L=look(id),F=await dress(r,id,L);if(n!==pvN)return;if(PV)PV.a.free(),PV.F.rune&&pvS.remove(PV.F.rune);const a=new Actor(r,heroClips,1);pvS.add(a.g);if(F.rune)pvS.add(F.rune);a.face=a.g.rotation.y=PV?.a.g.rotation.y??.35;PV={a,F,K:heroCfg[id],n:0};if(hit)PV.a.once((F.weapon.clips||heroCfg[id].anims.attack)[0],.8)}catch(e){console.error(e)}}
function preview(dt){const w=innerWidth,h=innerHeight,tall=w<h;pvT+=dt;if(PV){const a=PV.a;a.loop(PV.F.weapon.idle||PV.K.anims.idle);a.face+=dt*.55;a.step(dt);a.g.rotation.y=a.face;aura(PV.F,pvT,dt,0,0,null)}cam.fov=30;const D=tall?16:9.5;cam.position.set(0,3.6,D);cam.lookAt(0,1.45,0);cam.setViewOffset(w,h,tall?0:w*.28,tall?h*.31:0,w,h);cam.updateMatrixWorld();R.render(pvS,cam)}
let last=0,fc=0,ft=0;const manual=new URLSearchParams(location.search).has('manual');
function frame(t){if(!manual)requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||0);fc++;if(t-ft>500){$('fps').textContent=Math.round(fc*1000/(t-ft))+' fps';fc=0;ft=t}last=t;if(paused){preview(dt);return}if(!G)return;cam.fov=38;if(cam.view?.enabled)cam.clearViewOffset();else cam.updateProjectionMatrix();update(dt);if(G)visuals(dt);R.render(scene,cam)}
if(manual)window.__T={step(n,dt=1/60){for(let i=0;i<n&&!paused;i++){update(dt);visuals(dt)}},draw(){cam.fov=38;cam.clearViewOffset();cam.updateProjectionMatrix();R.render(scene,cam);return R.info.render},get G(){return G},start,set cls(v){cls=v},keys,spell,dodge,scene,cam,show,preview,set look(v){looks[cls]=v},get paused(){return paused}};
boot().then(()=>requestAnimationFrame(frame)).catch(e=>{console.error(e);$('info').textContent='The 3D models could not load. Check your connection and reload the page.'});
