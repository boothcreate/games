// Looks: what the newer relics leave on the floor, weapon stars and class entrances. The rules live in ../index.html.
import * as THREE from 'three';
const U=.11,TAU=Math.PI*2;

export function makeLooks({world,api,fx,makeHero,glowT,clips,makeBeast,ghost}){
const{X,Z,put,tmpO,pStick,pCube,pBar,pLump,ring,disk,glow,halo,cube,line,arc,shade,spot}=fx;
const box=(x,y,z,w,h,d,c,ry=0)=>{tmpO.position.set(x,y,z);tmpO.rotation.set(0,ry,0);tmpO.scale.set(w,h,d);put(pStick,c)};
const lit=(x,y,z,w,h,d,c)=>{tmpO.position.set(x,y,z);tmpO.rotation.set(0,0,0);tmpO.scale.set(w,h,d);put(pCube,c)};

/* ---------- the mirror image of Mirrormoon Beads: a second hero in pale moonlight ---------- */
const mir={v:null,job:false,cls:''};
const shellMat=(c,o,w)=>{const m=new THREE.MeshBasicMaterial({color:c,opacity:o,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,fog:false,side:THREE.BackSide});m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*'+w.toFixed(3)+';')};m.customProgramCacheKey=()=>'shell'+w.toFixed(3);return m};const mirM=new THREE.MeshLambertMaterial({color:'#b8d4ff',emissive:'#3a5ab0',emissiveIntensity:.9,transparent:true,opacity:.5,depthWrite:false});
function mirror(Rn,t,dt){const m=Rn.mirror||Rn.echo,v=mir.v;if(!m){if(v)v.g.visible=false;return}const H=api.hero();
 if(!v||mir.cls!==H.cls){if(!mir.job){mir.job=true;makeHero(H).then(q=>{mir.job=false;if(mir.v)mir.v.free();mir.v=q;mir.cls=H.cls;q.g.traverse(o=>{if(o.userData.fx||o.isSprite)o.visible=false;if(o.isMesh)o.castShadow=false});q.mat(mirM);q.g.visible=false;world.add(q.g)}).catch(e=>{mir.job=false;console.warn('mirror',e)})}return}
 if(!v.g.parent)world.add(v.g);v.g.visible=true;v.g.position.set(X(m.x),0,Z(m.y));v.g.rotation.y=Math.PI/2-m.face;
 if(m.atk>.1&&!(v.busy>.12))v.once(v.atkC[v.ai++%v.atkC.length],.3);v.loop(v.idleC);v.step(dt);
 ring(m.x,m.y,9,'#a8c8ff',.55,.08,1);glow(m.x,m.y,18,'#8ab0ff',.3);for(let i=0;i<3;i++){const u=(t*.8+i/3)%1;cube(X(m.x)+Math.cos(i*2.1+t)*.6,u*1.9,Z(m.y)+Math.sin(i*2.1+t)*.5,.09*(1-u)+.02,'#dce8ff')}}

/* ---------- war post, rune circle, spent arrows, the drops counted on a foe ---------- */
// the Cloudwalker's Robe: a cloud under the feet and slow rings that turn shots away
function floating(p,t){const k=p.fltK||0;if(k<=0)return;const x=X(p.x),z=Z(p.y),r=api.RX.float.r;ring(p.x,p.y,r,'#8af0dc',.35*k,.08,1);ring(p.x,p.y,r*(.55+.1*Math.sin(t*2)),'#d8fff4',.4*k,.085,1);glow(p.x,p.y,24,'#4ad0b8',.35*k);
 for(let i=0;i<7;i++){const a=i*TAU/7+t*.5,q=.42+.06*Math.sin(t*2+i);box(x+Math.cos(a)*q,.16*k+.04*Math.sin(t*2.2+i*2),z+Math.sin(a)*q*.8,.34*k,.2*k,.3*k,i%2?'#e8fbf6':'#c4eee6')}}
// saved from death: what brought you back rises around you
function saved(Rn,t){const q=Rn.saved;if(!q)return;const[,A,B,look]=api.SAVES[q.k],u=q.t/api.SAVE_T,x=X(q.x),z=Z(q.y),up=Math.min(1,q.t/.28),out=Math.max(0,1-Math.max(0,u-.6)/.4),k=up*out,rise=q.t*1.1;
 halo(x,1.3,z,5*k,A,.55*k);glow(q.x,q.y,70*up,A,.6*out);for(let i=0;i<3;i++){const r=((q.t*1.3+i/3)%1);ring(q.x,q.y,12+r*62,i%2?B:A,(1-r)*.8*out,.09,1)}
 for(let i=0;i<8;i++){const a=i*TAU/8+t*.6,h=2.6*k*(1+.3*Math.sin(t*9+i));box(x+Math.cos(a)*1.15,h/2,z+Math.sin(a)*1.15,.1,h,.1,i%2?A:B)}
 if(look==='wings'){for(const s of[-1,1])for(let i=0;i<6;i++){const a=.35+i*.28+.12*Math.sin(q.t*11),l=(2.5-i*.24)*k,x0=x+s*.25,y0=1.15+rise*.35;line(pStick,x0,y0,z-.35,x0+s*Math.cos(a-.35)*l,y0+Math.sin(1.55-a)*l,z-.55,(.36-i*.03)*k,i%2?A:B)}lit(x,2.75+rise*.4,z-.35,.5*k,.5*k,.5*k,B);lit(x,2.62+rise*.4,z-.02,.16*k,.16*k,.3*k,A)}
 else if(look==='snake'){let px=null;const n=20;for(let i=0;i<n;i++){const a=i/n*TAU*1.35+q.t*5,r=1.35,y=.25+i/n*2.4*k,w=(.34-.2*i/n)*k,cx=x+Math.cos(a)*r,cz=z+Math.sin(a)*r;if(px)line(pStick,px[0],px[1],px[2],cx,y,cz,w,i%2?A:'#3a9a3a');px=[cx,y,cz]}lit(px[0],px[1]+.1,px[2],.5*k,.36*k,.5*k,A);lit(px[0],px[1]+.26,px[2],.14*k,.14*k,.14*k,'#ff4030')}
 else if(look==='fate'){for(let i=0;i<6;i++){const a=i*TAU/6+q.t*4,y=1.2+.5*Math.sin(a*2+q.t*3),cx=x+Math.cos(a)*1.5*k,cz=z+Math.sin(a)*1.5*k;box(cx,y,cz,.5*k,.74*k,.06,i%2?'#e8fff8':'#0f6a60');lit(cx,y,cz+.05,.2*k,.28*k,.04,A)}}
 else if(look==='shield'){for(let i=0;i<8;i++){const a=i*TAU/8+q.t*1.4,cx=x+Math.cos(a)*1.45,cz=z+Math.sin(a)*1.45;box(cx,1.15,cz,.62*k,1.5*k,.12,i%2?A:'#b8873a');lit(cx,1.2,cz,.16*k,.8*k,.16,B)}}
 else{for(let i=0;i<9;i++){const a=i*TAU/9+q.t*2.4,h=(i*.37+q.t*.9)%1;box(x+Math.cos(a)*(1+.5*h),.4+h*2.4,z+Math.sin(a)*(1+.5*h),.42*k,.56*k,.04,i%3?'#f4e8cc':A)}lit(x,3+.2*Math.sin(t*6),z,.7*k,.7*k,.14,A)}}
function relics(Rn,t,dt){const p=Rn.p;mirror(Rn,t,dt);floating(p,t);saved(Rn,t);
 const q=Rn.post;if(q){const x=X(q.x),z=Z(q.y),life=api.RX.post.life,u=1-q.t/life,drop=Math.max(0,1-(life-q.t)/.15)*4;
  box(x,1.05+drop,z,.3,2.1,.3,'#8f5a34');box(x,1.62+drop,z,.72,.56,.6,'#c8603a');box(x,.98+drop,z,.6,.46,.52,'#d89a4a');box(x,2.14+drop,z,.46,.34,.42,'#e0b060');
  for(const s of[-1,1]){line(pStick,x+s*.3,2.2+drop,z,x+s*.82,2.55+drop,z,.16,'#f4e8cc');line(pStick,x+s*.82,2.55+drop,z,x+s*.8,2.95+drop,z,.1,'#f4e8cc');lit(x+s*.17,1.68+drop,z+.32,.14,.11,.04,'#fff0a0');lit(x+s*.14,1.03+drop,z+.28,.11,.09,.04,'#ffb040')}
  shade(q.x,q.y,7);const r=api.RX.post.r;ring(q.x,q.y,r,'#ff8a3a',.3,.075,1);ring(q.x,q.y,r*u,'#ffb040',.7,.085,1);halo(x,1.6,z,2.4,'#ff7a2a',.18+.12*Math.sin(t*14));glow(q.x,q.y,26,'#ff6a2a',.35)}
 const c=Rn.rune;if(c){const r=api.RX.rune.r,on=p.inRune,a=Math.min(1,c.t*2,(api.RX.rune.life-c.t)*5+.3)*(on?1:.6);disk(c.x,c.y,r,'#1a6ab0',.14*a,.055);ring(c.x,c.y,r,'#5ac8ff',.8*a,.09,1);ring(c.x,c.y,r-7,'#a8e4ff',.45*a,.09,1);
  for(let i=0;i<6;i++){const q2=t*.9+i*TAU/6,gx=X(c.x+Math.cos(q2)*(r-3.5)),gz=Z(c.y+Math.sin(q2)*(r-3.5));line(pStick,gx-.14,.12,gz-.1,gx+.14,.12,gz+.1,.07,'#dff6ff');line(pStick,gx,.12,gz-.18,gx,.12,gz+.18,.05,'#8ad8ff')}
  if(on)for(let i=0;i<5;i++){const u=(t*.7+i*.2)%1,q2=i*1.26;cube(X(c.x+Math.cos(q2)*r*.8),u*1.8,Z(c.y+Math.sin(q2)*r*.8),.11*(1-u)+.02,'#bfe8ff')}}
 if(Rn.stuck)for(const s of Rn.stuck){const x=X(s.x),z=Z(s.y+7),ca=Math.cos(s.a),sa=Math.sin(s.a);line(pStick,x,0,z,x-ca*.45,.62,z-sa*.45,.08,'#e0b070');lit(x-ca*.45,.62,z-sa*.45,.16,.16,.16,'#8ae4ff');halo(x-ca*.45,.62,z-sa*.45,.6,'#4ac8ff',.3)}
 for(const e of Rn.ents){if(!e.dose||e.hp<=0||e.spawn>0||e.boss&&e.wp)continue;const n=api.RX.drop.every,y=.35+e.r*.22,x=X(e.x),z=Z(e.y);for(let i=0;i<e.dose;i++){const a=Math.PI*(.15+.7*i/(n-2));lit(x+Math.cos(a)*(e.r*U+.22),y,z+Math.sin(a)*(e.r*U*.8+.2),.13,.13,.13,i>=n-2?'#f0ffa0':'#8ade2a')}}}


/* ---------- weapon stars: 1-5 gold, 6-10 blood red. Everything hangs on the hero's own model, so it shows wherever the hero does ---------- */
const GOLD='#ffbe30',RED='#ff1430';
const sm={},glowM=(c,o,over)=>sm[c+o+over]||(sm[c+o+over]=new THREE.SpriteMaterial({depthTest:!over,map:glowT,color:c,opacity:o,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,fog:false}));
const starT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),pt=(R,r)=>{g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r:R;g[i?'lineTo':'moveTo'](32+Math.cos(a)*q,34+Math.sin(a)*q)}g.closePath()};
 pt(31,14);g.fillStyle='#3a0208';g.fill();pt(25,11);g.fillStyle='#ff1a34';g.fill();pt(13,6);g.fillStyle='#ff9aa4';g.fill();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
const starM=new THREE.SpriteMaterial({map:starT,transparent:true,depthWrite:false,toneMapped:false,fog:false}),flashSM=new THREE.SpriteMaterial({map:glowT,color:'#fff0c0',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,fog:false});
// (added light turns pale pink on the monk's orange, so red fists are painted over instead)
const redFist=new THREE.SpriteMaterial({map:glowT,color:'#ff0018',transparent:true,depthWrite:false,depthTest:false,toneMapped:false,fog:false});
const veinT={value:0};
// red veins run through the weapon's own material (a copy of it), so relic looks keep their colours underneath
function veined(mat,k){const m=mat.clone(),old=mat.onBeforeCompile;m.onBeforeCompile=(sh,rn)=>{old&&old.call(m,sh,rn);sh.uniforms.vT=veinT;sh.uniforms.vK={value:k};sh.vertexShader='varying vec3 vVn;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvVn=position;');
  sh.fragmentShader='uniform float vT;uniform float vK;varying vec3 vVn;\n'+sh.fragmentShader.replace('#include <opaque_fragment>','{float q=sin(vVn.y*11.+sin(vVn.x*19.+vVn.z*15.)*1.8)+sin(vVn.x*16.+vVn.z*13.+sin(vVn.y*8.)*2.2);float l=(1.-smoothstep(.06,.34,abs(q)))*vK;outgoingLight=mix(outgoingLight,vec3(1.,.02,.06)*(1.05+.45*sin(vT*3.-vVn.y*5.)),l);}\n#include <opaque_fragment>')};
 const key=mat.customProgramCacheKey?.call(mat)||'';m.customProgramCacheKey=()=>'vein'+key;return m}
const seen={},W1=new THREE.Vector3(),W2=new THREE.Vector3();
const TN=18;// points in a swing ribbon
function ribbon(){const g=new THREE.BufferGeometry(),P=new Float32Array(TN*6),C=new Float32Array(TN*6),I=[];for(let i=0;i<TN-1;i++){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}
 g.setAttribute('position',new THREE.BufferAttribute(P,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('color',new THREE.BufferAttribute(C,3).setUsage(THREE.DynamicDrawUsage));g.setIndex(I);
 const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,fog:false}));m.frustumCulled=false;m.visible=false;return{m,P,C,age:new Float32Array(TN).fill(9),idle:9}}
const ribbons=new Set();
// Called once when a hero model is built. wep: the weapon's meshes, bone: finds a bone by name, stick: the hero's Rig.
function dress(v,H,wep,bone){const e=H.eq||{},w=e.weapon,n=w?w.stars|0:0,an=e.armor?e.armor.stars|0:0;if(w){const was=seen[w.id];seen[w.id]=n;if(was!==undefined&&n>was)v.flashT=.8}
 if(!n&&an<10&&!v.flashT)return;const low=api.SET.lowfx,red=n>5,c=red?RED:GOLD,melee=!w||(api.WK[w.kind]||{}).style==='melee';
 const sx=v.sx={n,c,red,anch:[],glows:[],sparks:[],trails:[],orbit:[],chest:null,flash:null,t:null,sp:0};
 // where the blade is: along each weapon mesh's longest side, or on the bare fists
 const at=(o,x,y,z)=>{const q=new THREE.Object3D();q.position.set(x,y,z);o.add(q);return q};
 if(wep.length)for(const m of wep){m.geometry.boundingBox||m.geometry.computeBoundingBox();const b=m.geometry.boundingBox,s=b.getSize(W1),ax=s.x>s.y&&s.x>s.z?'x':s.y>=s.z?'y':'z',lo=b.min[ax],hi=b.max[ax],far=Math.abs(hi)>=Math.abs(lo)?hi:lo,near=far===hi?lo:hi,both=Math.abs(near)>Math.abs(far)*.7;b.getCenter(W2);
   const p=k=>{const q=W2.clone();q[ax]=k;return at(m,q.x,q.y,q.z)};sx.anch.push({o:m,tip:p(far*.93),mid:p(both?near*.93:far*.55),base:p(both?0:far*.3),both})}
 else for(const h of['hand.r','hand.l']){const o=bone(h);if(o)sx.anch.push({o,tip:at(o,0,.3,0),mid:at(o,0,.08,0),base:at(o,0,-.12,0),fist:true})}
 if(!n)sx.anch.length=0;
 if(n){
  // a coloured rim around the weapon, outside the one its rarity gives
  const rw=[0,.028,.036,.046,.06,.07,.08][w.rar|0]||0,width=rw+(n<3?.032:n<5?.038:.042),op=[0,.5,.62,.72,.82,.9,.74,.8,.84,.88,.92][n];
  for(const m of wep){const sh=new THREE.Mesh(m.geometry,shellMat(c,op,width));sh.userData.fx=1;sh.frustumCulled=false;m.add(sh);v.own.push(sh.material);v.glows.push([sh.material,op])}
  if(red&&wep.length)for(const m of wep){const old=m.material,nw=veined(old,n>=8?1:.8);m.material=nw;v.own.push(nw);for(const q of v.ms)if(q[0]===m)q[1]=nw}
  // soft light along the blade
  const gop=[0,.3,.38,.44,.5,.55,.44,.5,.54,.58,.62][n],size=n<3?.72:n<5?.85:.95;
  for(const a of sx.anch){const spots=a.fist?[a.tip]:n<3?[a.tip]:n<5?[a.tip,a.mid]:[a.tip,a.mid,a.base];for(const q of spots){const s=new THREE.Sprite(glowM(c,a.fist?Math.min(.9,gop*1.35):gop,a.fist));s.scale.setScalar(size*(a.fist?1.45:q===a.tip?1:.8));q.add(s);sx.glows.push(s)}
   // bare fists have no blade to colour, so each gets a bright core of its own
   if(a.fist){const s=new THREE.Sprite(red?redFist:glowM(c,.95,true));s.scale.setScalar(size*(red?.95:.6));a.tip.add(s);sx.glows.push(s)}}
  if(n>=3){const count=low?4:n>=8?14:8;for(let i=0;i<count;i++){const s=new THREE.Sprite(glowM(i%3?c:red?'#ff8a70':'#fff2b0',1));s.visible=false;v.g.add(s);sx.sparks.push({s,t:9,dur:1,vx:0,vy:0,vz:0})}sx.every=(n>=8?.09:n>=5?.16:n>=4?.24:.34)*(low?2:1)}
  if(n>=5&&melee)for(const a of sx.anch.slice(0,2)){const q=ribbon();q.a=a;q.dur=n>=8?.3:.2;q.col=new THREE.Color(c);sx.trails.push(q);ribbons.add(q);world.add(q.m)}
  if(n>=10)for(let i=0;i<3;i++){const s=new THREE.Sprite(starM);s.scale.setScalar(.46);v.g.add(s);const tail=new THREE.Sprite(glowM(RED,.5));tail.scale.setScalar(.8);v.g.add(tail);sx.orbit.push({s,tail})}}
 if(an>=10){const o=bone('chest');if(o){const s=new THREE.Sprite(glowM('#ff4050',.95,true));s.position.set(.34,.4,.12);s.visible=false;o.add(s);sx.chest=s}}
 if(v.flashT){const s=new THREE.Sprite(flashSM);s.position.y=1.2;v.g.add(s);sx.flash=s}
 const f0=v.free;v.free=function(){for(const q of sx.trails){q.m.removeFromParent();q.m.geometry.dispose();q.m.material.dispose();ribbons.delete(q)}f0.call(v)}}
// once a frame for the hero that is being drawn (spin: the whirling attack is on)
function stars(v,t,spin){const sx=v.sx;if(!sx)return;const dt=sx.t==null?0:Math.max(0,Math.min(.05,t-sx.t));sx.t=t;veinT.value=t;const show=!v.gh;
 for(const s of sx.glows)s.visible=show;if(sx.glows.length){const k=1+Math.sin(t*3.1)*.08;for(let i=0;i<sx.glows.length;i++){const s=sx.glows[i],b=s.userData.b||(s.userData.b=s.scale.x);s.scale.setScalar(b*(i%2?2-k:k))}}
 if(sx.sparks.length){v.g.updateWorldMatrix(true,true);sx.sp-=dt;if(sx.sp<=0&&show){sx.sp=sx.every;const q=sx.sparks.find(q=>q.t>=q.dur);if(q&&sx.anch.length){const a=sx.anch[Math.random()*sx.anch.length|0],u=Math.random();a.base.getWorldPosition(W1);a.tip.getWorldPosition(W2);W1.lerp(W2,.25+.75*u);v.g.worldToLocal(W1);q.s.position.copy(W1);q.t=0;q.dur=.5+Math.random()*.5;q.vx=(Math.random()-.5)*.35;q.vz=(Math.random()-.5)*.35;q.vy=.35+Math.random()*.5;q.s.visible=true}}
  for(const q of sx.sparks){if(q.t>=q.dur)continue;q.t+=dt;if(q.t>=q.dur||!show){q.t=q.dur;q.s.visible=false;continue}q.s.position.x+=q.vx*dt;q.s.position.y+=q.vy*dt;q.s.position.z+=q.vz*dt;q.s.scale.setScalar(.34*(1-q.t/q.dur*.7))}}
 if(sx.trails.length){const nm=v.cur&&v.busy>0?v.cur.getClip().name:'',swing=show&&(spin||nm.indexOf('Melee_Attack')>=0);
  for(const q of sx.trails){const{P,C,age}=q;q.idle=swing?0:q.idle+dt;if(q.idle>q.dur){age.fill(9);continue}
   P.copyWithin(6,0,(TN-1)*6);age.copyWithin(1,0,TN-1);q.a.base.getWorldPosition(W1);q.a.tip.getWorldPosition(W2);if(q.a.both)W1.lerp(W2,.5);P[0]=W1.x;P[1]=W1.y;P[2]=W1.z;P[3]=W2.x;P[4]=W2.y;P[5]=W2.z;const fresh=age[1]>q.dur;age[0]=swing&&!fresh?0:9;
   if(fresh){age[0]=swing?0:9;for(let i=1;i<TN;i++){P.copyWithin(i*6,0,6);age[i]=9}}
   for(let i=0;i<TN;i++){if(i)age[i]+=dt;const k=Math.max(0,1-age[i]/q.dur)*.85;C[i*6]=q.col.r*k*.25;C[i*6+1]=q.col.g*k*.25;C[i*6+2]=q.col.b*k*.25;C[i*6+3]=q.col.r*k;C[i*6+4]=q.col.g*k;C[i*6+5]=q.col.b*k}
   q.m.geometry.attributes.position.needsUpdate=true;q.m.geometry.attributes.color.needsUpdate=true;q.m.visible=true}}
 for(let i=0;i<sx.orbit.length;i++){const{s,tail}=sx.orbit[i],a=t*2.1+i*TAU/3-v.g.rotation.y,y=1.15+Math.sin(t*2.6+i*2.1)*.22;s.position.set(Math.cos(a)*1.02,y,Math.sin(a)*1.02);tail.position.set(Math.cos(a-.28)*1.02,y,Math.sin(a-.28)*1.02);s.visible=tail.visible=show}
 if(sx.chest){const u=(t%2.4)/.45;sx.chest.visible=show&&u<1;if(u<1)sx.chest.scale.setScalar(Math.sin(u*Math.PI)*.9+.01)}
 if(sx.flash){v.flashT-=dt;const u=Math.max(0,v.flashT/.8);sx.flash.visible=u>0;sx.flash.scale.setScalar(1+3.2*(1-u));flashSM.opacity=u;if(u<=0){sx.flash.removeFromParent();sx.flash=null}}}
// ribbons live in the world, so each frame starts with them off; the hero that is drawn turns its own back on
function frame(){for(const q of ribbons)q.m.visible=false;if(ix.v&&!ix.seen)drop();ix.seen=false}
// a full gold (or blood red) edge on the outside of a swing, from 5 stars
function slash(v,f,g,a,u){const sx=v&&v.sx;if(!sx||sx.n<5)return;const long=sx.n>=8;arc(f.x,g,f.r*1.2,f.a+u*.5-.2,sx.c,a*.42,.9,long?1.5:1.1);if(long)arc(f.x,g,f.r*1.12,f.a+u*.35-.55,sx.c,a*.22,.86,1.2)}
// thrown and shot weapons leave a tinted trail
function shots(v,Rn,LIFT){const sx=v&&v.sx;if(!sx||sx.n<3)return;const len=sx.n>=8?15:sx.n>=5?11:7,w=sx.n>=5?.17:.11,al=sx.n>=5?.5:.32;
 for(const b of Rn.pb){if(b.skill||b.ally||b.spr==='wave'&&sx.n<5)continue;const sp=Math.hypot(b.vx,b.vy)||1,ux=b.vx/sp,uy=b.vy/sp,x=X(b.x),z=Z(b.y+LIFT);line(pBar,x,.9,z,x-ux*len*U,.9,z-uy*len*U,w,sx.c,al);
  if(sx.n>=6){const k=(performance.now()*.004+b.x*.13)%1;cube(x-ux*len*U*k+(k-.5)*.2,.9+Math.sin(k*9)*.18,z-uy*len*U*k,.09*(1-k)+.03,sx.c)}}}


/* ---------- class entrances (the rules and the timing are in index.html: INTRO, introPose) ---------- */
// per class: [from this second, clip, from this part of it, to this part, over this many seconds]
const ACT={berserker:[[0,'2H_Melee_Attack_Chop',0,.45,.4],[.4,'2H_Melee_Attack_Chop',.45,.72,.3],[.72,'Cheer',0,.45,.43]],
 paladin:[[0,'Spellcast_Raise',0,.55,.9],[.9,'Block',0,1,.4]],
 assassin:[[0,'Idle',0,.1,.6],[.6,'Dualwield_Melee_Attack_Slice',0,1,.5]],
 archer:[[0,'Dodge_Forward',0,1,.55],[.55,'Bow_Shoot',0,1,.6]],
 mage:[[0,'Idle',0,.05,.55],[.55,'Spellcast_Raise',0,.85,.6]],
 necro:[[0,'Spellcast_Long',0,.65,1.35]],
 monk:[[0,'Block',0,.4,.32],[.32,'Unarmed_Idle',0,.2,.3],[.62,'Unarmed_Melee_Attack_Punch_A',0,1,.4]],
 druid:[[0,'Idle',0,.05,.65],[.65,'Cheer',0,.55,.7]]};
const ix={v:null,seen:false,hawk:null,wolf:null};
function drop(){const v=ix.v;if(v){v.mx.stopAllAction();v.cur=null;v.busy=0;v.g.scale.setScalar(1);v.g.visible=true;v.gh=false;v.mat(null);ix.v=null}for(const k of['hawk','wolf'])if(ix[k]){ix[k].free();ix[k]=null}}
const prop=(k,n,s)=>{if(!ix[k]){ix[k]=makeBeast(n,s);world.add(ix[k].g)}ix[k].g.visible=true;return ix[k]};
function intro(Rn,v,t,dt){const I=Rn.intro,p=Rn.p,o=api.introPose(),x=X(p.x),z=Z(p.y),T=I.t,L=I.land,after=T-L,out=Math.max(0,Math.min(1,(I.dur-T)/.25));ix.seen=true;ix.v=v;
 // the hero: place, size, faded or not, and the exact frame of the move
 v.g.position.set(X(p.x+o.dx),o.h*U,z);v.g.scale.setScalar(o.k);v.g.visible=o.see>0;v.g.rotation.y=I.cls==='archer'&&T<L?Math.PI/2:I.cls==='archer'?.5:.12;
 const gh=o.see<1;if(v.gh!==gh){v.gh=gh;v.mat(gh?ghost:null)}
 let q=ACT[I.cls][0];for(const a of ACT[I.cls])if(T>=a[0])q=a;const clip=clips[q[1]];if(clip){v.mx.stopAllAction();const a=v.mx.clipAction(clip);a.reset().play();a.time=clip.duration*Math.min(.999,q[2]+(q[3]-q[2])*Math.min(1,(T-q[0])/q[4]));v.mx.update(0);v.cur=a;v.busy=q[1].indexOf('Melee_Attack')>=0?1:0}
 if(o.see>0)shade(p.x+o.dx,p.y,6.5*(1-Math.max(0,o.h)/150)*o.k);
 switch(I.cls){
  case'berserker':if(after<0){disk(p.x,p.y,18*(T/L),'#ff5a2a',.25,.07);for(let i=0;i<5;i++)line(pBar,x+Math.cos(i*1.26)*.7,o.h*U+2.2+i*.2,z+Math.sin(i*1.26)*.5,x+Math.cos(i*1.26)*.7,o.h*U+4.2+i*.2,z+Math.sin(i*1.26)*.5,.07,'#ffd0b0',.5)}
   else for(let i=0;i<9;i++){const a=i*.7+.3,r1=15+(i%3)*7,am=a+(i%2?.3:-.3),mx=p.x+Math.cos(am)*r1*.55,my=p.y+Math.sin(am)*r1*.45,w=.075*out+.005;line(pStick,X(p.x+Math.cos(a)*5),.06,Z(p.y+Math.sin(a)*4),X(mx),.06,Z(my),w,'#3a2a28');line(pStick,X(mx),.06,Z(my),X(p.x+Math.cos(a)*r1),.06,Z(p.y+Math.sin(a)*r1*.8),w*.6,'#3a2a28')}break;
  case'paladin':{const k=Math.min(1,T*4)*out;line(pBar,x,0,z,x,10,z,1.8*k,'#ffd860',.045);line(pBar,x,0,z,x,10,z,.6*k,'#fff0b0',.06);glow(p.x,p.y,26,'#ffd860',.24*k);ring(p.x,p.y,15,'#ffe9a0',.6*k,.09,1);spot(x,2.5,z,5,'#ffd860',.45*k);
   for(let i=0;i<6;i++){const u=(T*.9+i/6)%1;cube(x+Math.cos(i*2.4)*.9,(1-u)*5,z+Math.sin(i*2.4)*.7,.11*k*(1-u*.5)+.01,'#fff6c0')}break}
  case'assassin':{const k=Math.max(0,1-Math.max(0,T-.45)/.45),g=Math.min(1,T*5);if(k>0)for(let i=0;i<26;i++){const a=i*2.4+T*.8,r=.2+(i%5)*.24*g+T*(.4+(i%3)*.25);tmpO.position.set(x+Math.cos(a)*r,.2+(i%7)*.3+T*(.5+(i%2)*.5),z+Math.sin(a)*r*.7);tmpO.rotation.set(a,a*2,T*3);tmpO.scale.setScalar((.17+(i%4)*.06)*k*g);put(pLump,i%3===0?'#8a70a8':i%3===1?'#5a4872':'#3c3050')}
   glow(p.x,p.y,24,'#a060d0',.4*out);break}
  case'archer':{const h=prop('hawk','hawk',1.15),u=T/I.dur;h.g.position.set(x-7+u*14,3+Math.sin(u*3.1)*.7,z-1.2+u*1.6);h.g.rotation.y=Math.PI/2;h.step(dt,true,1);shade(p.x-64+u*128,p.y-10,4);break}
  case'mage':{const k=Math.min(1,T/L),a=out;disk(p.x,p.y,24*k,'#1a6ab0',.3*a,.06);ring(p.x,p.y,24*k,'#5ac8ff',a,.09,1);ring(p.x,p.y,17*k,'#a8e4ff',.7*a,.09,1);
   for(let i=0;i<6;i++){const q2=T*4+i*TAU/6,gx=X(p.x+Math.cos(q2)*20*k),gz=Z(p.y+Math.sin(q2)*20*k),h=after<0?.15+k*.5:.65+after*2.5;line(pStick,gx-.15,h,gz,gx+.15,h+.28,gz,.08,'#dff6ff');line(pStick,gx,h-.1,gz,gx,h+.38,gz,.06,'#8ad8ff')}
   if(after>=0&&after<.3){const u=1-after/.3;line(pBar,x,0,z,x,9,z,1.1*u,'#8ad8ff',u*.4);halo(x,1.4,z,3*u,'#bfe8ff',u*.5)}spot(x,1.6,z,5,'#4ab8ff',a*k);break}
  case'necro':{const g=Math.min(1,T/.35)*out;disk(p.x,p.y,26,'#0e3a22',.45*out,.055);ring(p.x,p.y,26,'#8affb0',.6*out,.09,1);glow(p.x,p.y,30,'#4cff90',.4*out);spot(x,1.5,z,5,'#40e080',g);
   for(let i=0;i<6;i++){const a=i*TAU/6+.4,bx=x+Math.cos(a)*1.45,bz=z+Math.sin(a)*1.1,h=g*(.95+.18*Math.sin(T*9+i*2)),ex=bx-Math.cos(a)*.3,ez=bz-Math.sin(a)*.25;if(h<.05)continue;line(pStick,bx,-.1,bz,ex,h,ez,.16,'#e8dcc0');tmpO.position.set(ex,h+.06,ez);tmpO.rotation.set(0,-a,0);tmpO.scale.set(.28,.2,.32);put(pStick,'#f4ecd8');
    const curl=Math.max(0,Math.sin(T*5+i));for(const d of[-.14,0,.14]){const fx=ex-Math.cos(a)*(.1+.18*curl)-Math.sin(a)*d,fz=ez-Math.sin(a)*(.1+.18*curl)+Math.cos(a)*d;line(pStick,ex-Math.sin(a)*d*.8,h+.1,ez+Math.cos(a)*d*.8,fx,h+.52-.2*curl,fz,.07,'#fff8e4')}}break}
  case'monk':if(after<0)for(let i=0;i<4;i++){const a=i*TAU/4+.7;line(pBar,x+Math.cos(a)*.5,o.h*U+1.6,z+Math.sin(a)*.4,x+Math.cos(a)*.5,o.h*U+3.8,z+Math.sin(a)*.4,.06,'#ffe9c0',.6)}
   else{const u=Math.min(1,after/.4);if(u<1)for(let i=0;i<14;i++){const a=i*TAU/14,r=8+44*u;cube(X(p.x+Math.cos(a)*r),.18+Math.sin(u*3.1)*.5,Z(p.y+Math.sin(a)*r*.85),.2*(1-u)+.03,'#d8c8a8')}}break;
  case'druid':{if(after<0){const u=T/L,w=prop('wolf','wolf',1.15);w.g.position.set(X(p.x-64*(1-u)),Math.abs(Math.sin(T*14))*.25,z);w.g.rotation.y=Math.PI/2;w.step(dt,true,1.6);shade(p.x-64*(1-u),p.y,6)}else if(ix.wolf)ix.wolf.g.visible=false;
   const g=Math.min(1,Math.max(0,after+.12)/.28)*out;if(g>0){for(let i=0;i<6;i++){const a0=i*TAU/6;let px=x+Math.cos(a0)*1.25,py=0,pz=z+Math.sin(a0)*1;for(let j=1;j<=5;j++){const f=j/5*g,a=a0+f*2.6,rr=1.25-f*.45,nx=x+Math.cos(a)*rr,ny=f*2.3,nz=z+Math.sin(a)*rr*.8;line(pStick,px,py,pz,nx,ny,nz,.17-.02*j,j%2?'#3c8a2a':'#5ac040');if(j>1)cube(nx,ny,nz,.19*g,'#8ae050');px=nx;py=ny;pz=nz}}glow(p.x,p.y,28,'#59c135',.4*g)}break}}}

return{relics,dress,stars,frame,slash,shots,intro}}
