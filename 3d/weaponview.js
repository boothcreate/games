// Weapons in the menus: the real model of one weapon (turning on the item card, and the next-star picture), the short
// show of its special power, and the builder that tools/bake_weapons.py uses to print the icon atlas.
// Everything is drawn with the game's own renderer (never a second WebGL context), at a spot far away from the room.
import * as THREE from 'three';

/* ---------- which pieces make which weapon ---------- */
// from: 'hero' = the class's own weapon on the hero model, 'gear' = a piece in gear/<cls>.glb, 'fists' = built here.
// tilt: how it leans (radians, minus = top to the right). gem: where the rarity gem sits (model units, 0 = the grip).
export const SHAPE={
 sword:{cls:'paladin',from:'hero',gem:[0,.2],tilt:-.75},greatsword:{cls:'berserker',from:'gear',gem:[0,.16],tilt:-.75},mace:{cls:'paladin',from:'gear',gem:[0,.92],tilt:-.7},
 axe:{cls:'berserker',from:'hero',gem:[0,.98],tilt:-.6},daggers:{cls:'assassin',from:'hero',pair:'cross',gem:[0,.18],tilt:0},taxe:{cls:'assassin',from:'gear',pair:'cross',gem:[0,.54],tilt:0},
 bow:{cls:'archer',from:'hero',gem:[0,0],tilt:-.75},xbow:{cls:'archer',from:'gear',top:1,gem:[0,.1],tilt:-.75},
 staff:{cls:'mage',from:'hero',gem:[0,.55],tilt:-.6},scythe:{cls:'mage',from:'gear',gem:[0,.86],tilt:-.5},wand:{cls:'mage',from:'gear',gem:[0,.12],tilt:-.7},orb:{cls:'mage',from:'gear',gem:[0,.22],tilt:0},
 wstaff:{cls:'druid',from:'hero',gem:[0,.55],tilt:-.6},whip:{cls:'druid',from:'gear',gem:[0,-.14],tilt:.1},
 skstaff:{cls:'necro',from:'hero',gem:[0,.55],tilt:-.6},scepter:{cls:'necro',from:'gear',gem:[0,.36],tilt:-.65},sickle:{cls:'necro',from:'gear',gem:[0,.1],tilt:-.55},bwand:{cls:'necro',from:'gear',gem:[0,.1],tilt:-.65},
 wraps:{cls:'monk',from:'fists',gem:[0,.02],tilt:-.3},fistb:{cls:'monk',from:'fists',claws:1,gem:[0,.04],tilt:-.3},qstaff:{cls:'monk',from:'gear',gem:[0,0],tilt:-.75}};
// The second and third name of a kind, and each weapon unique, get their own colours: [metal, grip and wood].
export const WAYS=[null,[[1.3,.88,.48],[1.4,.5,.4]],[[.42,.74,1.45],[.42,.52,.9]]];
export const UNIQ_WAYS={frostbite:[[.4,1.1,1.7],[.7,1,1.6]],earthsplitter:[[1.5,.55,.25],[.7,.4,.35]],sunfire:[[1.7,1,.25],[1.7,.9,.3]],voidheart:[[.8,.35,1.6],[.7,.35,1.5]],
 ghostbow:[[.7,1.6,1.5],[.9,2.1,2]],windrunner:[[.45,1.5,.9],[.4,1.25,.9]],starfall:[[1.3,.6,1.6],[1.1,.5,2]],tempest:[[.5,.9,1.8],[.5,1,2.4]],
 gravetide:[[.5,1.6,.65],[.5,1.1,.6]],galewraps:[[.75,1.2,1.35],[.55,1.15,1.3]],rootwarden:[[.8,1.3,.4],[.9,1.6,.4]],
 // the weapon masters' named weapons (4.0 special rooms)
 ms_fenn:[[1.5,1.2,.7],[1.2,.8,.5]],ms_pell:[[.9,1.4,1],[.6,1,.6]],ms_joan:[[1.5,.6,.5],[1.3,.4,.3]],ms_ortensia:[[1.5,1.4,1.6],[.5,.5,1.2]],ms_brun:[[.7,.75,.85],[1.5,1,.45]],ms_grudd:[[1.6,.5,.4],[.6,.45,.4]],
 ms_sunniva:[[1.7,1.35,.55],[1.4,.6,.3]],ms_sly:[[.55,1.3,.75],[.35,.6,.45]],ms_hatch:[[1.2,.9,.6],[.55,1.1,.5]],ms_wenna:[[.8,1.2,1.6],[1.4,1.4,1.5]],ms_quill:[[1.2,.8,1.6],[.9,.6,1.8]],ms_mort:[[.55,.6,.75],[.8,1.5,.9]]};

/* ---------- small helpers ---------- */
// recolours a model's palette texture: greys (metal, bone) by one tint, coloured parts (wood, leather, cloth) by another
function colourway(mat,way){const m=mat.clone(),uM={value:new THREE.Vector3(...way[0])},uG={value:new THREE.Vector3(...way[1])};
 m.onBeforeCompile=s=>{s.uniforms.wvM=uM;s.uniforms.wvG=uG;s.fragmentShader='uniform vec3 wvM;uniform vec3 wvG;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{vec3 c=diffuseColor.rgb;float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b));diffuseColor.rgb=mix(c*wvM,c*wvG,smoothstep(.25,.5,(hi-lo)/(hi+.001)));}')};
 m.customProgramCacheKey=()=>'wvway';return m}
const lam=(c,e=0)=>new THREE.MeshLambertMaterial({color:c,emissive:e?c:'#000',emissiveIntensity:e,flatShading:true});
// shared by every fist, gem and dummy, so nothing has to be thrown away when a card closes
const boxG=new THREE.BoxGeometry(1,1,1),gemG=new THREE.OctahedronGeometry(1,0),cylG=new THREE.CylinderGeometry(1,1,1,10),ringG=new THREE.TorusGeometry(1,.3,6,12);
const part=(g,geo,mat,w,h,d,x,y,z,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.scale.set(w,h,d);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);g.add(m);return m};
// one fist with its forearm: the monk's "weapon". Knuckles point up, the back of the hand faces the viewer.
function fist(side,wrap,skin){const g=new THREE.Group(),S=lam(skin),W=lam(wrap),D=lam(new THREE.Color(wrap).multiplyScalar(.55));
 part(g,boxG,S,.34,.3,.24,0,.1,0);for(let i=0;i<4;i++){const x=(i-1.5)*.086;part(g,boxG,S,.078,.14,.2,x,.3,.015);part(g,boxG,S,.074,.07,.11,x,.215,.14)}
 part(g,boxG,S,.1,.2,.13,side*.2,.08,.08,0,0,side*.5);part(g,boxG,W,.36,.085,.26,0,.19,0);part(g,boxG,W,.37,.08,.27,0,.03,0,0,0,side*.22);part(g,boxG,D,.3,.1,.23,0,-.08,0);
 part(g,cylG,W,.15,.34,.13,0,-.3,0);for(const y of[-.2,-.31,-.42])part(g,cylG,D,.156,.028,.136,0,y,0,0,0,side*.16);part(g,cylG,S,.13,.1,.115,0,-.52,0);return g}

/* ---------- one weapon as a group: long side up (+y), flat side to the viewer (+z), centred, 2 units long ---------- */
// spec: {kind, variant 0..2, relic, uniq}. ld: {hero(cls)->scene, gear(cls)->scene, relicCls(id)}
export async function buildWeapon(spec,ld){const K=SHAPE[spec.kind]||SHAPE.sword,cls=K.cls,mats=[];
 const pieces=async(name,bone)=>{const src=await ld.gear(cls);return src.children.filter(o=>{const[a,b]=(o.userData.name||'').split('|');return a===name&&(!bone||b===bone)}).map(o=>o.clone())};
 const rel=spec.relic&&ld.relicCls(spec.relic)===cls?'r_'+spec.relic:null;let hands=[];
 if(K.from==='fists'){const claws=rel?await pieces(rel):K.claws?await pieces('fistb'):[];
  const way=spec.uniq&&UNIQ_WAYS[spec.uniq],wrap=way?'#7fd4e8':rel?'#f2c14e':['#e8dcc0','#b0563c','#3f6fa8'][spec.variant|0]||'#e8dcc0';
  for(const[i,side]of[[0,-1],[1,1]]){const h=fist(-side,wrap,'#d9a070'),b=side<0?'hand.l':'hand.r';for(const c of claws)if((c.userData.name||'').split('|')[1]===b){c.scale.multiplyScalar(rel?1.18:1);h.add(c)}h.position.x=side*(rel?.3:.25);h.position.y=side>0?.09:-.05;h.rotation.z=side*-.08;hands.push(h)}}
 else{let list=rel?await pieces(rel):[];
  if(!list.length&&K.from==='gear')list=await pieces(spec.kind);
  if(!list.length){const root=await ld.hero(cls);root.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh&&(o.name.startsWith('Weapon_R')||K.pair&&o.name.startsWith('Weapon_L'))){const m=o.clone();m.visible=true;m.position.set(0,0,0);m.quaternion.identity();list.push(m)}})}
  hands=K.pair?list.slice(0,2):list.slice(0,1)}
 const inner=new THREE.Group();
 if(K.pair==='cross'&&hands.length>1){hands.forEach((h,i)=>{const s=i?1:-1,w=new THREE.Group();w.add(h);h.position.set(0,-.3,0);w.rotation.z=s*.62;w.position.z=s*.07;if(i)w.scale.x=-1;inner.add(w)})}else for(const h of hands)inner.add(h);
 const turn=new THREE.Group();turn.add(inner);if(K.top&&!rel)inner.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0,1,0),new THREE.Vector3(0,0,1),new THREE.Vector3(1,0,0)));
 // own copies of every material, so glows and colours never touch the hero or the drops
 const way=spec.uniq&&UNIQ_WAYS[spec.uniq]||!rel&&WAYS[spec.variant|0],meshes=[];turn.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.castShadow=false;
  o.material=way&&o.material.map?colourway(o.material,way):o.material.clone();if(way&&!o.material.map&&K.from!=='fists'){const t=new THREE.Color(...way[1]);o.material.color.multiply(t);o.material.emissive&&o.material.emissive.multiply(t)}mats.push(o.material);meshes.push(o)}});
 turn.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(turn),s=box.getSize(new THREE.Vector3()),c=box.getCenter(new THREE.Vector3()),dim=Math.max(.05,s.x,s.y,s.z),k=2/dim;
 const g=new THREE.Group(),hold=new THREE.Group();turn.position.sub(c);hold.add(turn);hold.scale.setScalar(k);g.add(hold);
 return{g,hold,turn,meshes,mats,dim,k,shape:K,rel:!!rel,centre:c}}

/* ---------- rarity on the model: a rim of light, gems from Rare up, gold rings from Legendary up, green for sets ---------- */
const SHELL_O=[0,.3,.4,.52,.66,.8,.85],SHELL_W=[0,.007,.009,.011,.014,.017,.017];
// w: [x, y, z] in the mesh's own units, so squashed boxes (the fists) get the same rim all round
function shellMat(c,o,w){const m=new THREE.MeshBasicMaterial({color:c,opacity:o,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,fog:false,side:THREE.BackSide});
 const u={value:new THREE.Vector3(...w)};m.onBeforeCompile=s=>{s.uniforms.wvW=u;s.vertexShader='uniform vec3 wvW;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*wvW;')};m.customProgramCacheKey=()=>'wvshell';return m}
export function dressRarity(v,{rar=0,col='#fff',set=null,shell=true,extras=true}){const wep=v.meshes,sc=new THREE.Vector3();v.g.updateMatrixWorld(true);
 const rim=(r,c,o,extra)=>{for(const m of wep){m.getWorldScale(sc);const d=(SHELL_W[r]+extra)*2,mt=shellMat(c,o,[sc.x,sc.y,sc.z].map(q=>d/Math.max(.001,Math.abs(q)))),s=new THREE.Mesh(m.geometry,mt);s.userData.fx=1;s.frustumCulled=false;m.add(s);v.mats.push(mt)}};
 if(shell&&rar)rim(rar,col,SHELL_O[rar],0);if(shell&&set)rim(3,set,.42,.014);
 if(!extras||rar<2)return;const K=v.shape,c=v.centre,cross=K.pair==='cross',pts=cross?[1,-1].map(s=>[-Math.sin(s*.62)*(K.gem[1]-.3),Math.cos(.62)*(K.gem[1]-.3),s*.07]):K.from==='fists'?[[-.25,K.gem[1]-.05,.16],[.25,K.gem[1]+.09,.16]]:[[K.gem[0],K.gem[1],0]];
 const gem=new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:rar>=4?.9:.45,roughness:.25,metalness:.2,flatShading:true}),gold=lam(rar>=5?'#ffe28a':'#e8b04a',.35),g=new THREE.Group();v.mats.push(gem,gold);
 const r=(rar>=4?.085:.066)*v.dim/2,depth=K.from==='fists'?.7:1.5;
 for(const[x,y,z]of pts){part(g,gemG,gem,r,r*1.25,r*depth,x-c.x,y-c.y,z-c.z);if(rar>=4)part(g,ringG,gold,r*1.08,r*1.3,r*1.6,x-c.x,y-c.y,z-c.z)}
 g.traverse(o=>{o.frustumCulled=false});v.hold.add(g)}
export function freeWeapon(v){if(!v)return;v.g.removeFromParent();for(const m of v.mats)m.dispose()}

/* ---------- the stage on the item card ---------- */
const SX=400,H0=1.15,TAU=Math.PI*2;
export function makeView(C){
 const{R,world,cam,loadHero,loadGear,makeHero,looks,fx,begin,flush,U,PW,PH}=C;
 const ld={hero:loadHero,gear:loadGear,relicCls:C.relicCls};
 const eye=new THREE.PerspectiveCamera(30,1.2,.1,60),keyL=new THREE.DirectionalLight('#fff4e0',0),bgs={};
 const bg=col=>{let t=bgs[col];if(!t){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,58,2,64,64,82);const k=new THREE.Color(col).multiplyScalar(.2);
  q.addColorStop(0,'rgb('+[k.r,k.g,k.b].map((x,i)=>Math.round(Math.pow(x,1/2.2)*255*.75+[22,17,16][i])).join(',')+')');q.addColorStop(1,'#0d0a0b');g.fillStyle=q;g.fillRect(0,0,128,128);t=bgs[col]=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace}return t};
 let main=null,next=null,show=null,t=0,drawn=0,errs=0;
 // a weapon on the stage: the model, leaning, inside a turntable that the star look hangs on
 function slot(key,spec){const s={key,spec,g:new THREE.Group(),w:null,v:null,dead:false,shot:false,spin:0};const lean=new THREE.Group();lean.position.y=H0;s.g.add(lean);s.g.position.set(SX,0,0);
  if(spec.gear)pieceSlot(s,lean);else buildWeapon(spec,ld).then(w=>{if(s.dead){freeWeapon(w);return}s.w=w;lean.rotation.z=w.shape.tilt;lean.add(w.g);
   const n=spec.stars|0;dressRarity(w,{rar:spec.rar,col:spec.col,set:spec.set});
   // the same star look the hero wears (looks3d.js). A "bow" has no swing ribbons, which a turning model never needs.
   const v={g:s.g,own:[],ms:[],glows:[],cur:null,busy:0,free(){}};s.g.visible=false;world.add(s.g);looks.dress(v,{eq:{weapon:{id:'wv'+n,stars:n,rar:spec.rar,kind:'bow'}}},w.meshes.filter(m=>!m.userData.fx),()=>null);
   if(v.sx){const f=spec.kind==='wraps'||spec.kind==='fistb'?.8:.62;for(const q of v.sx.glows)q.scale.multiplyScalar(f);for(const q of v.sx.orbit){q.s.scale.multiplyScalar(.72);q.tail.scale.multiplyScalar(.7)}}s.v=v}).catch(e=>{console.warn('weapon view',e);errs++});return s}
 // armor, offhand, ring or amulet: the model the game builds for it, sized to the stage (stars show as studs on armor)
 function pieceSlot(s,lean){const spec=s.spec,q=C.gearSpec(spec.it,spec.cls);q.look.stars=spec.stars|0;
  C.gearModel(q).then(m=>{if(s.dead){for(const g of[...m.geos,...m.mats])g.dispose();return}
   // the piece itself sets the size; with wings it shrinks only as far as they need to stay in the picture
   m.g.updateMatrixWorld(true);const own=new THREE.Box3(),all=new THREE.Box3().setFromObject(m.g);for(const o of m.g.children)if(!o.userData.wing)own.expandByObject(o);
   const z=own.getSize(new THREE.Vector3()),c=own.getCenter(new THREE.Vector3()),za=all.getSize(new THREE.Vector3()),hold=new THREE.Group(),w=new THREE.Group();let k=1.85/Math.max(.05,z.x,z.y,z.z);
   if(m.wing){k=Math.min(k,2.1/Math.max(za.x,za.y,za.z));c.y=(all.min.y+all.max.y)/2}
   m.g.position.sub(c);hold.add(m.g);hold.scale.setScalar(k);w.add(hold);w.traverse(o=>{o.frustumCulled=false});lean.add(w);s.g.visible=false;world.add(s.g);s.w={g:w,geos:m.geos,mats:m.mats,n:m.n};s.v={piece:1,wing:m.wing,own:[],free(){}}}).catch(e=>{console.warn('piece view',e);errs++})}
 function drop(s){if(!s)return;s.dead=true;if(s.v){s.v.free();for(const m of s.v.own)m.dispose()}if(s.w&&s.w.geos){for(const g of[...s.w.geos,...s.w.mats])g.dispose();s.w.g.removeFromParent()}else freeWeapon(s.w);s.g.removeFromParent();return null}
 /* ----- the special power, acted out against a straw dummy ----- */
 const dummy=()=>{const g=new THREE.Group(),wood=lam('#7a5232'),straw=lam('#d8b060'),red=lam('#c0392b'),rope=lam('#4a2f22'),top=new THREE.Group();
  part(g,boxG,wood,.9,.1,.9,0,.05,0);part(g,boxG,wood,.16,1,.16,0,.55,0);part(top,boxG,wood,1.1,.12,.12,0,.62,0);part(top,cylG,straw,.34,.76,.3,0,.42,0);for(const y of[.14,.7])part(top,cylG,rope,.355,.05,.315,0,y,0);
  part(top,boxG,straw,.4,.4,.38,0,1.1,0);part(top,cylG,red,.2,.03,.2,0,.45,.29,Math.PI/2);part(top,cylG,straw,.09,.04,.09,0,.45,.31,Math.PI/2);top.position.y=.6;g.add(top);
  const mats=[wood,straw,red,rope];return{g,top,mats,white(on){straw.emissive.set(on?'#806050':'#000')}}};
 function newShow(key,spec){const s={key,spec,g:new THREE.Group(),hero:null,d:dummy(),dead:false,t:0,acted:-1,foe:null,spin:0};s.g.add(s.d.g);s.d.g.position.set(SX+1.45,0,0);s.d.g.rotation.y=-.35;if(spec.gear)s.d.g.visible=false;
  makeHero(spec.hero).then(v=>{if(s.dead){v.free();return}s.hero=v;v.g.position.set(SX-1.55,0,0);v.g.rotation.y=Math.PI/2;world.add(v.g);v.g.visible=false}).catch(e=>{console.warn('weapon show',e);errs++});
  s.g.visible=false;world.add(s.g);return s}
 function dropShow(s){if(!s)return;s.dead=true;if(s.hero){s.hero.g.removeFromParent();s.hero.free()}if(s.foe)for(const m of s.foe.mats)m.dispose();s.g.removeFromParent();for(const m of s.d.mats)m.dispose();return null}
 /* ----- drawing: borrow the renderer for one small picture, then hand everything back ----- */
 function snap(canvas,colour,near){const pr=R.getPixelRatio(),el=R.domElement,k=Math.min(1,el.width/canvas.width,el.height/canvas.height),w=Math.floor(canvas.width*k),h=Math.floor(canvas.height*k);if(w<2||h<2)return false;
  const was={bg:world.background,exp:R.toneMappingExposure,auto:R.shadowMap.autoUpdate};world.background=bg(colour);R.toneMappingExposure=1.15;R.shadowMap.autoUpdate=false;
  eye.aspect=w/h;eye.updateProjectionMatrix();R.setViewport(0,0,w/pr,h/pr);R.setScissor(0,0,w/pr,h/pr);R.setScissorTest(true);R.render(world,eye);R.setScissorTest(false);
  const size=R.getSize(new THREE.Vector2());R.setViewport(0,0,size.x,size.y);world.background=was.bg;R.toneMappingExposure=was.exp;R.shadowMap.autoUpdate=was.auto;
  const x=canvas.getContext('2d');x.drawImage(el,0,el.height-h,w,h,0,0,canvas.width,canvas.height);drawn++;return true}
 function lit(run){const lights=[];for(const l of world.children)if(l.isHemisphereLight||l.isDirectionalLight&&l!==keyL){lights.push([l,l.intensity,l.color.clone(),l.groundColor&&l.groundColor.clone(),l.position.clone()]);
   l.color.set(l.isHemisphereLight?'#aab4e8':'#fff0d8');if(l.groundColor)l.groundColor.set('#5a3c30');l.intensity=l.isHemisphereLight?1.6:2;if(l.isDirectionalLight){l.position.set(SX-4,7,9);l.target.position.set(SX,0,0);l.target.updateMatrixWorld()}}
  try{run()}finally{for(const[l,i,c,g,p]of lights){l.intensity=i;l.color.copy(c);if(g)l.groundColor.copy(g);l.position.copy(p)}}}
 const see=(px,py,pz,ly,f)=>{eye.fov=f;eye.position.set(SX+px,py,pz);eye.lookAt(SX,ly,0);eye.updateMatrixWorld()};

 function frame(want,dt){t+=dt;
  if(!want){if(main||next||show){main=drop(main);next=drop(next);show=dropShow(show)}return}
  const{spec,canvas}=want,key=spec.key;
  if(want.show){if(main&&main.g.parent)main.g.visible=false;
   if(!show||show.key!==key){show=dropShow(show);show=newShow(key,spec)}
   const s=show;if(!s.hero)return;s.t=(s.t+dt)%CYCLE;
   if(spec.gear)tryOn(s,want,dt);else lit(()=>{s.g.visible=true;s.hero.g.visible=true;const quat=cam.quaternion.clone();see(0,3.3,8.4,.85,34);begin();cam.quaternion.copy(eye.quaternion);
    act(s,dt);flush();snap(canvas,spec.col,0);cam.quaternion.copy(quat);begin();flush();s.g.visible=false;s.hero.g.visible=false})}
  else{show=dropShow(show);if(!main||main.key!==key){main=drop(main);main=slot(key,spec)}
   const s=main;if(s.v){lit(()=>{s.g.visible=true;if(!want.held)s.spin+=dt*.8;const a=s.spin+(want.drag||0)+(s.v.piece?.45:0);s.w.g.rotation.y=s.v.wing?Math.sin(s.spin*.8)*.45+(want.drag||0):a-.38*Math.sin(2*a);// with wings it only sways, so they stay behind
     // rolls about its own long axis, slowest face on
      see(0,H0+.35,4.7,H0,30);if(!s.v.piece)looks.stars(s.v,t,false);snap(canvas,spec.col);s.g.visible=false})}}
  // the small picture of the next star, drawn once
  const nx=want.next;if(!nx){next=drop(next);return}const nk=key+'+';if(!next||next.key!==nk){next=drop(next);next=slot(nk,{...spec,stars:(spec.stars|0)+1})}
  if(next.v&&(next.shot!==nx||nx.wvFresh)){lit(()=>{next.g.visible=true;next.w.g.rotation.y=next.v.wing?.2:next.v.piece?.45:-.35;see(0,H0+.2,4.2,H0,30);if(!next.v.piece)looks.stars(next.v,.4,false);if(snap(nx,spec.col)){next.shot=nx;nx.wvFresh=false;if(next.v.piece)pips(nx,next.spec.stars)}next.g.visible=false})}}
 // the stars it would have, along the foot of the small picture: gold for 1 to 5, then blood red
 function pips(c,n){const x=c.getContext('2d'),r=c.width/15;for(let i=0;i<Math.min(5,n);i++){const px=c.width/2+(i-(Math.min(5,n)-1)/2)*r*2.5,py=c.height-r*1.4;x.fillStyle=i<n-5?'#ff3448':'#ffc82a';x.strokeStyle='#120d0b';x.lineWidth=Math.max(1,r/3);x.beginPath();x.moveTo(px,py-r);x.lineTo(px+r,py);x.lineTo(px,py+r);x.lineTo(px-r,py);x.closePath();x.stroke();x.fill()}}
 // "Try it on": your hero wearing the piece, turning (totems and quivers ride on the back, so those start turned round;
 // rings and amulets are small and sit in front, so there the hero only sways)
 function tryOn(s,want,dt){const{spec,canvas}=want,h=s.hero,it=spec.it,back=it.slot==='offhand'&&(it.kind==='totem'||it.kind==='quiver'),small=it.slot==='ring'||it.slot==='amulet';if(!want.held)s.spin+=dt*.7;
  lit(()=>{h.g.visible=true;h.loop(h.idleC);h.step(dt);h.g.position.set(SX,0,0);h.g.rotation.y=(back?2.6:.3)+(small?Math.sin(s.spin)*.7:s.spin)+(want.drag||0);if(it.slot==='amulet')see(0,2.1,5,1.2,30);else see(0,2.5,7.4,1.1,28);looks.stars(h,t,false);snap(canvas,spec.col);h.g.visible=false})}

 /* ----- the shows. Time u runs 0..CYCLE; the blow lands at HIT. ----- */
 const gx=x=>x/U+PW/2,gy=z=>z/U+PH/2,ring=(x,z,r,c,a,h)=>fx.ring(gx(x),gy(z),r/U,c,a,h),disk=(x,z,r,c,a,h)=>fx.disk(gx(x),gy(z),r/U,c,a,h),glow=(x,z,r,c,a)=>fx.glow(gx(x),gy(z),r/U,c,a);
 const{halo,cube,line}=fx,bar=(x1,y1,z1,x2,y2,z2,w,c,a=1)=>line(fx.pBar,x1,y1,z1,x2,y2,z2,w,c,a),stick=(x1,y1,z1,x2,y2,z2,w,c,a=1)=>line(fx.pStick,x1,y1,z1,x2,y2,z2,w,c,a);
 const cl=v=>v<0?0:v>1?1:v,rn=i=>{const s=Math.sin(i*91.7)*43758.5;return s-Math.floor(s)};
 const zap=(x1,y1,z1,x2,y2,z2,c,w,seed)=>{let px=x1,py=y1,pz=z1;for(let i=1;i<=7;i++){const u=i/7,j=i<7?1:0,x=x1+(x2-x1)*u+j*(rn(seed+i)-.5)*.5,y=y1+(y2-y1)*u+j*(rn(seed+i+9)-.5)*.5,z=z1+(z2-z1)*u+j*(rn(seed+i+19)-.5)*.4;bar(px,py,pz,x,y,z,w,c,1);px=x;py=y;pz=z}};
 const boom=(x,y,z,a,c,c2,big=1)=>{if(a<=0||a>=1)return;const e=1-(1-a)*(1-a);ring(x,z,.2+1.5*big*e,c,1-a,.1);disk(x,z,.3+1.1*big*e,c,(1-a)*.5,.07);halo(x,y,z,(1+2.6*e)*big,c,(1-a)*.85);
  for(let i=0;i<16;i++){const q=i*TAU/16+rn(i),r=e*(.6+rn(i+3))*big,h=y+Math.sin(a*3)*(rn(i+7))*1.1-a*.5;cube(x+Math.cos(q)*r,Math.max(.1,h),z+Math.sin(q)*r*.7,.17*(1-a)+.03,i%2?c:c2)}};
 // spins face on to the viewer
 const axe=(x,y,z,a,c)=>{const ca=Math.cos(a),sa=Math.sin(a);stick(x-ca*.6,y-sa*.6,z,x+ca*.42,y+sa*.42,z,.16,'#8f5a34');cube(x+ca*.45-sa*.2,y+sa*.45+ca*.2,z,.46,c);cube(x+ca*.42-sa*.44,y+sa*.42+ca*.44,z,.28,'#eef4ff');halo(x,y,z,1.4,c,.4)};
 const hammer=(x,y,z,a,k=1)=>{const ca=Math.cos(a),sa=Math.sin(a);stick(x,y,z,x+ca*.5*k,y+sa*.5*k,z,.1*k,'#a8761a');stick(x+ca*.5*k-sa*.24*k,y+sa*.5*k+ca*.24*k,z,x+ca*.5*k+sa*.24*k,y+sa*.5*k-ca*.24*k,z,.24*k,'#fff0a0');halo(x+ca*.45*k,y+sa*.45*k,z,1.1*k,'#ffd860',.55)};
 const arrow=(x,y,z,dx,dy,dz,c)=>{const l=Math.hypot(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l;stick(x-dx*.55,y-dy*.55,z-dz*.55,x,y,z,.06,'#e8d0a0');cube(x,y,z,.12,'#eef4ff');bar(x-dx*1.1,y-dy*1.1,z-dz*1.1,x-dx*.4,y-dy*.4,z-dz*.4,.09,c,.5);halo(x,y,z,.55,c,.5)};
 const spikes=(x,z,a,c,c2,n,r)=>{if(a<=0||a>=1)return;const h=Math.sin(Math.min(1,a*1.6)*Math.PI*.5)*(1-cl((a-.7)/.3));for(let i=0;i<n;i++){const q=i*TAU/n+.3,rr=r*(.55+.45*rn(i)),bx=x+Math.cos(q)*rr,bz=z+Math.sin(q)*rr*.7;bar(bx,0,bz,bx+Math.cos(q)*.25,h*(.8+rn(i+5)*.7),bz,.17,c,1);cube(bx+Math.cos(q)*.26,h*(.8+rn(i+5)*.7),bz,.13,c2)}};
 const skel=(x,z,a)=>{if(a<=0)return;const h=cl(a*2.2)*1.0-1.0,b='#e8dcc0';stick(x-.14,h,z,x-.1,h+.55,z,.11,b);stick(x+.14,h,z,x+.1,h+.55,z,.11,b);stick(x,h+.5,z,x,h+1.05,z,.13,b);for(const y of[.72,.9])stick(x-.24,h+y,z,x+.24,h+y,z,.08,b);
  cube(x,h+1.28,z,.34,'#f4ecd8');cube(x-.08,h+1.3,z+.18,.08,'#8affb0');cube(x+.08,h+1.3,z+.18,.08,'#8affb0');const sw=Math.sin(t*9)*.25;stick(x+.24,h+.92,z,x+.6,h+.7+sw,z+.1,.08,b);stick(x+.6,h+.7+sw,z+.1,x+1.05,h+1+sw,z+.1,.09,'#cbdbfc');stick(x-.24,h+.92,z,x-.4,h+.55,z,.08,b);ring(x,z,.55,'#8affb0',.6,.09)};
 const MELEE=new Set(['quake','clap','fire','frost','speed','slash','shadow','summon','vines','wave','blades']);
 function act(s,dt){const u=s.t,a=(u-HIT)/1.3,h=s.hero,key=s.spec.show,hx0=SX-1.55,dx=SX+1.45,n=Math.floor(t/CYCLE);
  const near=MELEE.has(key)||s.spec.melee&&!RANGED.has(key),reach=near?1.55:0,lunge=u<HIT-.3?0:u<HIT?cl((u-HIT+.3)/.3):u<CYCLE-.5?1:1-cl((u-CYCLE+.5)/.4),hx=hx0+reach*lunge;
  // the hero
  const beat=u<HIT-.25?0:u<HIT+.55?1:2,id=n*3+beat;if(id!==s.acted){s.acted=id;if(beat===1&&h.atkC.length)h.once(h.atkC[h.ai++%h.atkC.length],.55)}
  h.loop(h.idleC);h.step(dt);h.g.position.x=hx;h.g.position.z=0;h.g.rotation.y=Math.PI/2;fx.shade(gx(hx),gy(0),6.5);fx.shade(gx(dx),gy(0),6);
  looks.stars(h,t,false);
  // the dummy takes it
  const hurt=a>=0&&a<.5?1-a*2:0;s.d.top.rotation.z=-Math.sin(a*26)*hurt*.3;s.d.g.position.x=dx+hurt*.14;s.d.white(a>=0&&a<.12);
  const hy=1.25;
  if(!near&&u>HIT-.32&&u<HIT&&!OWNSHOT.has(key)){const k=(u-HIT+.32)/.32,x=hx+.5+(dx-hx-.8)*k,c=s.spec.col;if(s.spec.kind==='bow'||s.spec.kind==='xbow')arrow(x,hy,0,1,0,0,c);else{halo(x,hy,0,1,c,.8);cube(x,hy,0,.24,'#fff');bar(x-.8,hy,0,x,hy,0,.14,c,.6)}}
  if(a>=0&&a<.3){halo(dx,hy,.3,1.6*(1-a),'#fff0c0',.8*(1-a/.3))}
  (SHOWS[key]||SHOWS.blast)({u,a,hx,dx,hy,c:s.spec.col,s})}
 // one per kind of power; a = 0 at the blow, about 1 when it has faded
 const SHOWS={
  quake({a,hx,dx,c,s}){if(a<0||a>1)return;const e=cl(a*2.2);for(let k=0;k<3;k++){const q=a-k*.12;if(q>0&&q<.7)ring((hx+dx)/2,0,.4+q*3.4,k?'#d9a066':'#ffd080',1-q/.7,.1)}
   for(let i=0;i<10;i++){const q=i*TAU/10+.2,mx=(hx+dx)/2+.3,r1=.9+1.6*rn(i),m=r1*.55;stick(mx+Math.cos(q)*.2,.06,Math.sin(q)*.15,mx+Math.cos(q+.25)*m*e,.06,Math.sin(q+.25)*m*e*.7,.11*(1-a),'#ff9a3c');stick(mx+Math.cos(q+.25)*m*e,.06,Math.sin(q+.25)*m*e*.7,mx+Math.cos(q)*r1*e,.06,Math.sin(q)*r1*e*.7,.08*(1-a),'#ffd080')}
   for(let i=0;i<14;i++){const q=i*2.4,r=.5+1.7*rn(i)*e;cube(hx+1.2+Math.cos(q)*r,Math.max(.05,Math.sin(cl(a*1.4)*Math.PI)*(.5+rn(i+2))),Math.sin(q)*r*.7,.2*(1-a)+.03,i%2?'#a8957c':'#6b5a4a')}
   if(s.spec.holy)for(let i=0;i<7;i++){const q=i*.9,x=dx+Math.cos(q)*1,z=Math.sin(q)*.8,f=(t*2+i*.3)%1;cube(x,f*1.2,z,.2*(1-f)*(1-a)+.02,i%2?'#ffd860':'#fff6c0');glow(x,z,.5,'#ffb040',.5*(1-a))}},
  clap({a,dx,hx}){if(a<0||a>.9)return;const x=(hx+dx)/2+.4;if(a<.4)for(let i=0;i<5;i++)zap(x+(i-2)*.7,4.4,(i%2)*.4-.2,x+(i-2)*.45,.1,(i%2)*.5-.25,i%2?'#fff6a0':'#bfe8ff',.09,i*7+Math.floor(t*18));
   ring(x,0,.3+a*3,'#ffe860',1-a,.1);ring(x,0,.2+a*2,'#fff',1-a,.12);halo(x,1.2,0,4*(1-a),'#fff0a0',(1-a)*.5);for(let i=0;i<4;i++){const q=t*6+i*TAU/4;cube(dx+Math.cos(q)*.55,2.5,Math.sin(q)*.4,.16,'#fbf236')}},
  axes({u,hx,dx,c}){const k=(u-HIT+.35)/1.5;if(k<0||k>1)return;const go=Math.sin(k*Math.PI),x=hx+.4+(dx-hx+.5)*go;for(const s of[-1,1]){const y=1.35+s*(.15+.75*Math.abs(Math.sin(k*Math.PI*2))),z=s*.2;axe(x,y,z,t*14*s,'#cbdbfc');for(let j=1;j<6;j++){const q=Math.sin(cl(k-j*.025)*Math.PI);cube(hx+.4+(dx-hx+.5)*q,y,z,.17*(1-j/6),c)}}},
  storm({a,hx,dx,hy}){if(a<-.1||a>.75)return;const seed=Math.floor(t*20),pts=[[hx+.5,hy,0],[dx,hy+.1,.2],[dx-.9,2.5,-.6],[dx+1,1,-.4],[dx-.2,.2,.8]];for(let i=0;i<pts.length-1;i++){if(a<i*.09-.1)break;const p=pts[i],q=pts[i+1];zap(p[0],p[1],p[2],q[0],q[1],q[2],'#bfe8ff',.1,seed+i*13);zap(p[0],p[1],p[2],q[0],q[1],q[2],'#5a9cff',.04,seed+i*31);halo(q[0],q[1],q[2],1.1,'#8ac8ff',.6)}},
  skybolt({a,dx}){if(a<0||a>.6)return;const seed=Math.floor(t*20);if(a<.35){zap(dx+.4,5,0,dx,1.3,0,'#fff6a0',.16,seed);zap(dx-.5,5,-.3,dx,1.3,0,'#bfe8ff',.07,seed+40)}boom(dx,.4,0,a/.6,'#fff0a0','#8ac8ff',.8)},
  comet({u,a,hx,dx}){const k=(u-.15)/(HIT-.15);if(k>0&&k<1){const x=hx+(dx-hx)*k,y=1.3+Math.sin(k*Math.PI)*2;halo(x,y,0,2.2,'#ff7a20',.9);cube(x,y,0,.55,'#ffd860');for(let j=1;j<9;j++){const q=k-j*.035;if(q<0)break;cube(hx+(dx-hx)*q,1.3+Math.sin(q*Math.PI)*2+(rn(j)-.5)*.2,(rn(j+4)-.5)*.3,.4*(1-j/9),j%2?'#ff7a20':'#c84a14')}}boom(dx,1.1,0,a,'#ff7a20','#ffd860',1.25)},
  meteor({u,a,dx}){const fall=(k,x,z,size,late)=>{const q=(u-HIT+.6-late)/.6;if(q>0&&q<1){const y=5.2*(1-q)+.6,px=x-(1-q)*1.6;halo(px,y,z,2*size,'#ff6a20',.9);cube(px,y,z,.55*size,'#8a4a30');cube(px,y,z,.35*size,'#ffb040');for(let j=1;j<6;j++)cube(px-j*.13,y+j*.42,z,.3*size*(1-j/6),j%2?'#ff7a20':'#ffd860');ring(x,z,1*size,'#ff5a2a',.7,.09)}boom(x,.5,z,(u-HIT-late)/1,'#ff6a20','#ffd860',size)};
   fall(0,dx,0,1.3,0);fall(1,dx-1.2,.6,.6,.25);fall(2,dx+1,-.5,.6,.42)},
  frost({a,dx,hx}){if(a<-.1||a>1.1)return;const q=cl(a+.1),x=(hx+dx)/2+.5,fade=1-cl((a-.7)/.4);disk(x,0,.5+2*cl(q*2),'#7ac8ff',.45*fade,.06);ring(x,0,.5+2*cl(q*2),'#dff6ff',.9*fade,.09);
   for(let i=0;i<30;i++){const f=(t*.9+rn(i))%1,ax=x+(rn(i+1)-.5)*4;cube(ax+Math.sin(t*3+i)*.2,(1-f)*3.6,(rn(i+2)-.5)*2,.1*fade,'#eaf8ff')}
   if(a>0){const g=cl(a*5)*fade;for(let i=0;i<8;i++){const q2=i*TAU/8;bar(dx+Math.cos(q2)*.7,0,Math.sin(q2)*.55,dx+Math.cos(q2)*.42,(1.2+rn(i)*.9)*g,Math.sin(q2)*.35,.24*g,i%2?'#8ad8ff':'#c8f0ff',.9)}cube(dx,2.4,0,.34*g,'#eaf8ff')}},
  fire({a,dx,hx}){if(a<0||a>1.15)return;const fade=1-cl((a-.8)/.35);for(const[x,z,r]of[[dx,0,1.1],[dx-1,.5,.6],[dx+.9,-.4,.6]]){disk(x,z,r,'#ff5a1a',.4*fade,.06);glow(x,z,r*1.3,'#ff8a2a',.6*fade)}
   for(let i=0;i<34;i++){const f=(t*1.7+rn(i))%1,x=dx+(rn(i+1)-.5)*(i<20?1:2.8);cube(x+Math.sin(t*7+i)*.1,f*(i<20?2.6:1),(rn(i+2)-.5)*(i<20?.7:1.4)+.2,.3*(1-f)*fade+.02,f<.3?'#ffe890':f<.65?'#ff8a20':'#c8341a')}halo(dx,1.3,.3,2.6,'#ff6a1a',.45*fade)},
  phoenix({u,a,hx,dx}){boom(SX-1.55,1,0,(u-HIT+.35)/.9,'#ff6a20','#ffd860',.9);boom(dx-.2,1,0,a,'#ff6a20','#ffd860',1.2);if(u>HIT-.35&&u<HIT+.2){const q=cl((u-HIT+.35)/.35);for(const s of[-1,1])for(let j=0;j<6;j++){const k=cl(q-j*.05);bar(SX-1.55+2.8*k,1.4+Math.sin(k*3)*.8,0,SX-1.55+2.8*k-.45,1.4+Math.sin(k*3)*.8+s*(.1+j*.13),0,.13,j%2?'#ffd860':'#ff7a20',.9)}}},
  rain({a,dx}){ring(dx,0,1.35,'#ffd860',a<.8?.6:0,.09);for(let i=0;i<14;i++){const q=(a+.25-i*.05)/.3,x=dx+(rn(i)-.5)*2.4,z=(rn(i+8)-.5)*1.5;if(q>0&&q<1)arrow(x-(1-q)*1.1,4.6*(1-q)+.2,z,1.1,-4.6,0,'#ffd860');else if(q>=1&&q<2.6){stick(x,.02,z,x-.14,.55,z,.06,'#e8d0a0');if(q<1.5)ring(x,z,.2+(q-1)*.5,'#fff0c0',1.5-q,.09)}}},
  volley({u,a,hx,dx,hy,c,s}){const k=(u-HIT+.35)/.75;if(k>0&&k<1)for(let i=-2;i<=2;i++){const x=hx+.5+(dx-hx+1.1)*k,z=i*.2*k,y=hy+i*.44*k;arrow(x,y,z,dx-hx+1.1,i*.44,i*.2,c)}if(a>0&&a<.6){ring(dx,0,.3+a*2,c,1-a/.6,.1);halo(dx,hy,.2,2*(1-a),c,.6)}},
  bounce({u,hx,dx,hy,c}){const pts=[[hx+.5,hy,0],[dx,hy,0],[dx-1,2.4,-.5],[dx+.9,.7,.5],[dx-.6,.3,.9]],k=(u-HIT+.35)/.35;if(k<0||k>=4.6)return;const i=Math.min(3,Math.floor(k)),f=cl(k-i),p=pts[i],q=pts[i+1];if(k<4)arrow(p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,p[2]+(q[2]-p[2])*f,q[0]-p[0],q[1]-p[1],q[2]-p[2],c);
   for(let j=1;j<=i+1&&j<pts.length;j++){const z=pts[j],age=k-j;if(age>=0&&age<1){halo(z[0],z[1],z[2],1.5*(1-age),'#fff0c0',.8*(1-age));cube(z[0],z[1],z[2],.3*(1-age),c)}if(j<=i)bar(pts[j-1][0],pts[j-1][1],pts[j-1][2],z[0],z[1],z[2],.05,c,.45*(1-cl(age/2)))}},
  hammers({u,hx,dx,c}){const k=(u-HIT+.4)/1.4;if(k<0||k>1)return;for(let i=0;i<3;i++){const q=k*TAU*1.4+i*TAU/3,r=.5+k*2.3;const x=hx+.6+Math.cos(q)*r,z=Math.sin(q)*r*.55;hammer(x,1.2,z,q*3,1.25);for(let j=1;j<6;j++){const p=q-j*.13;cube(hx+.6+Math.cos(p)*r,1.3,Math.sin(p)*r*.55,.13*(1-j/6),'#ffd860')}}ring(hx+.6,0,.5+k*2.3,'#ffd860',.5*(1-k),.09)},
  dawn({u,a,dx}){const q=(u-HIT+.45)/.45;bar(dx,0,0,dx,6,0,1.2*(1-cl(a)),'#ffd860',.06*cl(q));if(q>0&&q<1)hammer(dx,5.4-q*3.4,.1,-Math.PI/2,2);else if(a>=0&&a<.55)hammer(dx,2,.1,-Math.PI/2,2);boom(dx,.5,0,a,'#ffd860','#fff6c0',1.1)},
  moon({a,dx}){if(a<-.3||a>1)return;const k=cl((a+.3)*4)*(1-cl((a-.6)/.4));bar(dx,0,0,dx,7,0,1.3*k,'#a8c8ff',.07);bar(dx,0,0,dx,7,0,.5*k,'#e8f0ff',.11);disk(dx,0,1.2,'#8ab0ff',.45*k,.06);ring(dx,0,1.2,'#dce8ff',.9*k,.09);
   for(let i=0;i<14;i++){const f=(t*.8+rn(i))%1,q=i*2.4;cube(dx+Math.cos(q)*.8,(1-f)*4,Math.sin(q)*.6,.13*k*(1-f*.5),'#f0f4ff')}cube(dx-.2,3.4,0,.5*k,'#f4f8ff')},
  blades({a,hx,c}){for(let i=0;i<3;i++){const q=t*5+i*TAU/3,x=hx+Math.cos(q)*1.25,z=Math.sin(q)*.95;bar(x-Math.sin(q)*.36,1.15,z+Math.cos(q)*.36,x+Math.sin(q)*.36,1.15,z-Math.cos(q)*.36,.15,'#eaf4ff',.95);halo(x,1.15,z,1,c,.55);for(let j=1;j<6;j++){const p=q-j*.14;cube(hx+Math.cos(p)*1.25,1.15,Math.sin(p)*.95,.12*(1-j/6),c)}}ring(hx,0,1.25,c,.35,.08)},
  shadow({u,a,dx}){const q=cl((u-HIT+.5)/.3);if(a<.05){for(let i=0;i<26;i++){const f=i/26,x=dx+.85+Math.sin(i*2.4+t*4)*.2*(1-f*.5),z=Math.cos(i*3.1)*.22;cube(x,f*2.1*q,z,.34*(1-f*.4)*q,i%3?'#3c3050':'#6a4890')}cube(dx+.75,1.75*q,.3,.09,'#ff5ad0')}boom(dx+.4,1,0,a,'#a060d0','#ff5ad0',1.2)},
  wave({u,a,hx,dx,hy,c}){const k=(u-HIT+.1)/.8;if(k<0||k>1)return;const x=hx+.7+(dx-hx+1.4)*k;for(let j=0;j<3;j++){const xx=x-j*.45,r=.5+k*1.1-j*.15;if(xx<hx+.5)continue;for(let i=-7;i<7;i++){const q=i*.2,p=(i+1)*.2;bar(xx+Math.cos(q)*r*.45,hy+Math.sin(q)*r,0,xx+Math.cos(p)*r*.45,hy+Math.sin(p)*r,0,.13-j*.035,j?c:'#fff6e0',(1-k*.6)*(1-j*.25))}}ring(x,0,.4+k,c,.6*(1-k),.09)},
  vines({a,dx}){spikes(dx,0,a,'#4a9a2a','#c8ff8a',9,1.15);spikes(dx,0,a-.18,'#3c7a22','#8ae050',6,1.8);if(a>0&&a<1){glow(dx,0,1.8,'#59c135',.6*(1-a));for(let i=0;i<22;i++){const q=i*.55,f=i/22*cl(a*2.4),x=dx+Math.cos(q*2.2)*.48,z=Math.sin(q*2.2)*.42;cube(x,f*2.1,z,.14*(1-cl((a-.7)/.3)),'#6ac040')}}},
  summon({u,a,dx,hx}){const q=u-HIT+.35;skel(dx-.2,.95,q>0?q/1.2:0);skel(dx+.9,-.6,q>.3?(q-.3)/1.2:0);if(q>0&&q<1.6){disk(dx-.2,.95,.7,'#2a8a4a',.35,.06);disk(dx+.9,-.6,.7,'#2a8a4a',.35,.06);for(let i=0;i<14;i++){const f=(t+rn(i))%1;cube(dx+(rn(i+1)-.4)*2.2,f*1.8,(rn(i+2)-.5)*1.8,.11*(1-f),'#8affb0')}}},
  corpse({a,dx}){boom(dx,1,0,a,'#8ade2a','#e0d6c3',1.3);boom(dx-1.1,.5,.7,a-.22,'#8ade2a','#ff7a20',.7);boom(dx+1,.5,-.6,a-.36,'#ff7a20','#ffd860',.7);if(a>0&&a<.8)for(let i=0;i<8;i++){const q=i*TAU/8,r=a*2.6;stick(dx+Math.cos(q)*r,.3+Math.sin(a*3.6)*(1+rn(i)),Math.sin(q)*r*.6,dx+Math.cos(q)*(r+.3),.3+Math.sin(a*3.6)*(1+rn(i))+.1,Math.sin(q)*(r+.3)*.6,.1,'#f4ecd8')}},
  voidbolt({u,a,hx,dx,hy}){const k=(u-HIT+.6)/.6;if(k>0&&k<1){const x=hx+.4+(dx-hx-.4)*k,y=hy+Math.sin(k*Math.PI)*1.3,z=Math.sin(k*TAU)*.9;halo(x,y,z,1.8,'#9a4aff',.9);cube(x,y,z,.36,'#e8c8ff');for(let j=1;j<10;j++){const q=k-j*.03;if(q<0)break;cube(hx+.4+(dx-hx-.4)*q,hy+Math.sin(q*Math.PI)*1.3,Math.sin(q*TAU)*.9,.26*(1-j/10),j%2?'#7a2ad0':'#b86aff')}}boom(dx,1.2,0,a,'#9a4aff','#e8c8ff',1.1)},
  spears({u,a,hx,dx,hy,c,s}){const k=(u-HIT+.35)/.7,ice=s.spec.ice,C1=ice?'#8ad8ff':'#f4ecd8',C2=ice?'#eaf8ff':'#e0d6c3';if(k>0&&k<1)for(let i=-1;i<=1;i++){const x=hx+.6+(dx-hx+1)*k,z=i*.3*k,y=hy+i*.65*k;stick(x-.9,y-i*.2,z-i*.1,x,y,z,.14,C2);cube(x+.05,y,z,.24,C1);bar(x-1.7,y,z-i*.5,x-.8,y,z-i*.25,.12,ice?'#4a9cff':'#8affb0',.55);halo(x,y,z,.9,ice?'#8ad8ff':'#8affb0',.55)}if(a>0&&a<.6)boom(dx,1.2,0,a/.8,C1,C2,.8)},
  speed({u,hx,dx,c,s}){const q=u-HIT+.3;if(q<0||q>1.6)return;const fade=1-cl((q-1.1)/.5);for(let i=0;i<16;i++){const f=(t*3+rn(i))%1,y=.3+rn(i+1)*1.9,z=(rn(i+2)-.5)*1.2,x=hx+.6-f*2.4;bar(x,y,z,x-.7,y,z,.06,i%2?c:'#fff',(1-f)*fade)}
   for(let i=0;i<3;i++){const p=(u*3.2+i*.33)%1,a2=-1.1+p*2.2;bar(dx-.55+Math.sin(i*2)*.2,1.2+Math.sin(a2)*.8,.3+i*.1,dx+.55,1.2-Math.sin(a2)*.8,.3+i*.1,.11*(1-p)*fade,c,1)}ring(hx,0,.8,c,.6*fade,.09)},
  buff({a,hx,dx,c}){if(a<-.3||a>1.2)return;const k=cl((a+.3)*3)*(1-cl((a-.8)/.4));ring(hx+0,0,.9,c,.9*k,.09);ring(hx,0,.6,'#fff',.6*k,.1);glow(hx,0,1.6,c,.6*k);bar(hx,0,0,hx,4,0,1.1*k,c,.045);for(let i=0;i<18;i++){const f=(t*.8+rn(i))%1,q=i*2.4+t*2;cube(hx+Math.cos(q)*.8,f*2.6,Math.sin(q)*.6,.14*k*(1-f),i%3?c:'#fff6e0')}},
  blast({a,dx,c}){boom(dx,1.1,0,a,c,'#fff0c0',1.1)},
  slash({a,dx,c}){if(a<0||a>.7)return;for(let i=0;i<3;i++){const q=a-i*.1;if(q<0||q>.4)continue;const s=i%2?1:-1;bar(dx-.8,1.2+s*(.8-q*4),.45,dx+.8,1.2-s*(.8-q*4),.45,.18*(1-q/.4),i===2?'#fff':c,1)}boom(dx,1.1,0,a,c,'#fff',.6)}};
 return{frame,
  info:()=>({drawn,errs,main:main&&{key:main.key,ready:!!main.v},next:next&&{ready:!!next.v},show:show&&{key:show.key,ready:!!show.hero,t:show.t},stage:world.children.filter(o=>o.position.x>SX-10).length}),
  // tests: hold the show at one moment
  seek(u){if(show){show.t=u%CYCLE;show.acted=-1}},shows:()=>Object.keys(SHOWS)}}
const CYCLE=2.7,HIT=.85,RANGED=new Set(['rain','volley','bounce','comet','voidbolt','spears','storm']),OWNSHOT=new Set(['axes','hammers','comet','voidbolt','spears','volley','bounce','wave','meteor','dawn','moon','rain']);
