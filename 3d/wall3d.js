// The Thing in the Wall: a head and two hands far bigger than the room, built from blocks. Everything is made ONCE while
// loading; a fight only moves the pieces. The rules live in index.html (R.wall); this file draws what they say.
import * as THREE from 'three';
const U=.11,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,WX=x=>(x-152)*U,WZ=y=>(y-104)*U,TAU=Math.PI*2;
export function makeWall({world,pix,ring,disk,glow,halo,cube,spot,line}){
 let seed=7;const rn=(a,b)=>a+(seed=seed*16807%2147483647)/2147483647*(b-a),col=new THREE.Color(),o=new THREE.Object3D();
 // merge coloured boxes [w,h,d,x,y,z,colour,rz,rx,ry] into one mesh, each box a slightly different shade
 const unit=new THREE.BoxGeometry(1,1,1).toNonIndexed(),UP=unit.attributes.position.array,UN=unit.attributes.normal.array;
 function geo(list){const n=list.length*36,P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),v=new THREE.Vector3(),m=new THREE.Matrix3();
  list.forEach(([w,h,d,x,y,z,c,rz=0,rx=0,ry=0],i)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(w,h,d);o.updateMatrix();m.getNormalMatrix(o.matrix);col.set(c).multiplyScalar(rn(.9,1.1));
   for(let k=0;k<36;k++){const j=i*36+k;v.fromArray(UP,k*3).applyMatrix4(o.matrix);v.toArray(P,j*3);v.fromArray(UN,k*3).applyMatrix3(m).normalize();v.toArray(N,j*3);col.toArray(C,j*3)}});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));return g}
 const lam=(o={})=>pix(new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true,...o}),3.2);
 const stone=lam(),flash=lam({emissive:'#5a3426'}),dead=lam({color:'#b4b0aa',emissive:'#181614'}),frost=lam({color:'#9fdcff',emissive:'#123a5a'});
 const mesh=(list,to,x=0,y=0,z=0,shadow=true)=>{const m=new THREE.Mesh(geo(list),stone);m.position.set(x,y,z);m.castShadow=shadow;m.receiveShadow=false;m.userData.list=list;m.frustumCulled=false;to.add(m);return m};
 const A='#9a8c78',B='#b4a58c',D='#6c6056',K='#2a211e',IV='#efe2c0',RT='#6e4a30',MS='#5c7a3a';
 // ---- the head
 function buildHead(){const g=new THREE.Group(),skin=[];const L=[
   [11,4.2,4.2,0,6.3,-.4,A],[8.6,1,3.6,0,8.7,-.7,B],[5,.7,3,0,9.4,-1.1,A],[2.2,4.4,3.6,-5.7,4.8,-.6,D],[2.2,4.4,3.6,5.7,4.8,-.6,D],
   [4.9,1.25,1.7,-2.75,5.85,1.9,B,-.2],[4.9,1.25,1.7,2.75,5.85,1.9,B,.2],[1.6,1.1,1.2,0,5.4,2.1,D],
   [3.5,2.1,.4,-2.75,4.35,1.75,K],[3.5,2.1,.4,2.75,4.35,1.75,K],
   [2.9,2.1,2.3,-4.35,2.95,1.1,A,.1],[2.9,2.1,2.3,4.35,2.95,1.1,A,-.1],[1.8,.8,.6,-4.3,3.6,2.3,B,.25],[1.8,.8,.6,4.3,3.6,2.3,B,-.25],
   [1.5,2.3,1.6,0,3.75,2.35,B],[2.3,.8,1.7,0,2.95,2.55,A],[.55,.4,.2,-.55,2.95,3.42,K],[.55,.4,.2,.55,2.95,3.42,K],
   [8.2,.95,2.4,0,2.35,1.15,A],[9,2.6,2.2,0,2.2,-1.4,K],
   [.3,1.8,.15,-.9,7.4,1.76,K,.45],[.3,1.4,.15,-.25,6.6,1.78,K,-.5],[.25,1.1,.15,3.6,7.6,1.76,K,-.3],[.25,.9,.15,3.2,6.9,1.78,K,.6]];
  for(const q of L)skin.push(q);
  for(let i=0;i<7;i++){const x=-3.45+i*1.15,h=rn(.65,1)*(i===1||i===5?1.45:1);skin.push([.78,h,.6,x,1.9-h/2,2.15,IV,rn(-.08,.08)])}
  for(let i=0;i<22;i++){const x=rn(-5.2,5.2),y=rn(5.2,8.4);skin.push([rn(.6,1.5),rn(.45,1),.5,x,y,1.7,[A,B,D][i%3],rn(-.1,.1)])}
  for(let i=0;i<9;i++)skin.push([rn(.7,1.8),.3,rn(.6,1.4),rn(-4.5,4.5),9.25+(i%2)*.35,rn(-1.8,.2),MS]);
  // roots grown into horns
  for(const s of[-1,1]){let x=s*4.6,y=7.9,z=.2,a=s*.95,w=1.35;for(let i=0;i<6;i++){const l=1.25-i*.07;x+=Math.sin(a)*l*.82;y+=Math.cos(a)*l*.82;skin.push([w,l,w,x,y,z,i%2?RT:'#825a38',-a]);a-=s*.19;w*=.82;if(i===2)skin.push([.35,1.5,.35,x+s*.7,y-.2,z+.3,RT,-s*1.8])}
   for(let i=0;i<4;i++)skin.push([.28,rn(1.6,3.4),.3,s*rn(4.6,6.6),rn(3,5),1.35,RT,s*rn(-.35,.35)])}
  const skull=mesh(skin,g);
  const jaw=new THREE.Group();jaw.position.set(0,2.35,-.9);g.add(jaw);
  const J=[[8.2,1.25,3.3,0,-1.5,1.55,A],[5,1.15,1.3,0,-1.95,3,B],[2,.8,.6,0,-2.1,3.7,A],[1.4,2.5,2,-4.25,-.6,.45,D,-.12],[1.4,2.5,2,4.25,-.6,.45,D,.12],[6.6,.3,2.6,0,-.8,1.4,'#5a2420']];
  for(let i=0;i<6;i++){const x=-2.9+i*1.16,h=rn(.55,.85)*(i===0||i===5?1.6:1);J.push([.72,h,.55,x,-.95+h/2,3.1,IV,rn(-.08,.08)])}
  for(let i=0;i<6;i++)J.push([.26,rn(.8,2),.26,rn(-3,3),-2.4,rn(2,3.2),RT,rn(-.2,.2)]);
  const jm=mesh(J,jaw);
  const eyes=[-1,1].map(s=>{const e=new THREE.Mesh(new THREE.BoxGeometry(1.85,1.05,.3),new THREE.MeshBasicMaterial({color:'#ffe060',toneMapped:false}));e.position.set(s*2.75,4.35,2.05);e.rotation.z=s*.14;e.frustumCulled=false;g.add(e);
   const p=new THREE.Mesh(new THREE.BoxGeometry(.38,.85,.12),new THREE.MeshBasicMaterial({color:'#1a0c06'}));p.position.set(0,0,.2);e.add(p);return{e,p}});
  return{g,jaw,eyes,parts:[skull,jm]}}
 // ---- a hand: palm, four fingers of three joints, a thumb. The fingers point at the hero (+z).
 function buildHand(s){const g=new THREE.Group(),body=new THREE.Group(),parts=[];g.add(body);
  parts.push(mesh([[3.7,1.15,2.5,0,0,-.5,A],[3.4,.45,1.5,0,.7,-.55,B],[2.7,1.5,1.5,0,.05,-2.3,D],[3.1,.6,.7,0,.2,-2.9,RT],[1,.3,1.1,s*.7,.98,-1,MS],[.8,.25,.7,-s*.9,.95,0,MS],[.2,.2,2.2,-s*.4,.95,-1.3,RT,0,0,.35],[.9,.4,.6,-1.25,.62,.6,B],[.9,.4,.6,-.42,.68,.65,B],[.9,.4,.6,.44,.68,.65,B],[.9,.4,.6,1.3,.62,.6,B]],body));
  const joint=(par,w,len,c,tip)=>{const j=new THREE.Group();par.add(j);const L=[[w,w*.95,len*.96,0,0,len/2,c],[w*1.12,w*.45,len*.3,0,w*.36,len*.12,B]];if(tip)L.push([w*.62,w*.5,len*.45,0,-w*.12,len*1.05,K,0,.35]);parts.push(mesh(L,j));return j};
  const fingers=[-1.33,-.45,.45,1.33].map((x,i)=>{const k=i===1||i===2?1.1:.94,base=new THREE.Group();base.position.set(x,.05,.65);base.rotation.y=x*.09;body.add(base);const a=joint(base,.82,1.15*k,A),b=joint(a,.74,.95*k,D),c=joint(b,.64,.8*k,A,1);b.position.z=1.15*k;c.position.z=.95*k;return[a,b,c]});
  const tb=new THREE.Group();tb.position.set(-s*1.85,-.1,-1.1);tb.rotation.y=-s*.75;body.add(tb);const t1=joint(tb,.98,1.25,A),t2=joint(t1,.82,1,D,1);t2.position.z=1.25;
  return{g,body,fingers,thumb:[t1,t2],parts,s}}
 function pose(h,curl,lift,finger,t){for(let i=0;i<4;i++){const up=finger===i?lift:0,c=curl+(curl<.3?Math.sin(t*2+i*1.3+h.s)*.04:0),[a,b,d]=h.fingers[i];a.rotation.x=c*.55-up*.9-(1-c)*.14;b.rotation.x=c*1.15+up*.3+.12;d.rotation.x=c*1.2+.14}
  h.thumb[0].rotation.x=curl*.5;h.thumb[1].rotation.x=curl*.9+.1;h.thumb[0].rotation.y=h.s*curl*.55;h.body.position.y=1.05+curl*.85}
 const setMat=(x,m)=>{if(x.m===m)return;x.m=m;for(const p of x.parts)p.material=m};
 const root=new THREE.Group();root.visible=false;world.add(root);
 // the Thing's room is wider than the rest: the whole creature moves to its middle (ox in world units, cg the middle in game pixels)
 let ox=0,cg=152;
 const head=buildHead();root.add(head.g);head.g.scale.setScalar(.9);
 const hands=[-1,1].map(s=>{const h=buildHand(s);root.add(h.g);
  h.arm=[0,1].map(i=>mesh([[1.6-i*.25,1.6-i*.25,1.04,0,0,.5,i?A:D],[1.9-i*.3,1.9-i*.3,.14,0,0,.3,RT],[1.2,.5,.3,0,.7,.65,B],[.3,.3,.85,.8,.2,.5,RT,0,.2,.15]],root));h.parts.push(...h.arm);return h});
 // ---- the wall it breaks, the jagged rim of the hole and the rubble: two batches of blocks
 const cubeG=geo([[1,1,1,0,0,0,'#ffffff']]),blockM=pix(new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}),2.2),NB=150,NR=64;
 const inst=n=>{const m=new THREE.InstancedMesh(cubeG,blockM,n);m.frustumCulled=false;m.castShadow=true;m.setColorAt(0,col.set('#fff'));m.count=0;root.add(m);return m},bricks=inst(NB),rim=inst(NR);
 const Bk=[];for(let i=0;i<NB;i++)Bk.push({x:0,y:0,z:0,w:1,h:1,d:1,vx:0,vy:0,vz:0,rx:0,ry:0,sp:0,st:0,age:0,c:0});
 let nB=0,tone=new THREE.Color('#6a5a60'),falling=false;
 const put=(m,i,x,y,z,w,h,d,rx,ry,c)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.scale.set(w,h,d);o.updateMatrix();m.setMatrixAt(i,o.matrix);if(c)m.setColorAt(i,c)};
 const flush=(m,n)=>{m.count=n;m.visible=n>0;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true};
 const shade=k=>col.copy(tone).multiplyScalar(k);
 function buildWall(){seed=11;nB=0;falling=false;for(let row=0;row<5;row++)for(let x=-7.9+(row%2?.9:0);x<7.6&&nB<NB;x+=1.98){const b=Bk[nB];Object.assign(b,{x:x+.9,y:row*1.12+.56,z:-10.1+rn(-.12,.12),w:1.92,h:1.08,d:1.1,vx:0,vy:0,vz:0,rx:0,ry:0,st:0,age:0,c:rn(.8,1.12)});put(bricks,nB,b.x,b.y,b.z,b.w,b.h,b.d,0,0,shade(b.c));nB++}
  flush(bricks,nB)}
 function buildRim(){seed=23;let i=0;for(const s of[-1,1])for(let k=0;k<13&&i<NR;k++){const w=rn(.7,1.7),h=rn(.7,1.4);put(rim,i++,s*(8.1+rn(-.25,.5)),k*.68+.3,-9.9+rn(-.4,.3),w,h,rn(.8,1.5),rn(-.2,.2),rn(-.4,.4),shade(rn(.7,1.15)))}
  for(let k=0;k<14&&i<NR;k++){const x=k%2?rn(6,9.4):-rn(6,9.4),q=rn(.35,.95);put(rim,i++,x,q/2,-9.4+rn(0,2.2),q*1.3,q,q,0,rn(0,3),shade(rn(.7,1.1)))}flush(rim,i)}
 function pile(){seed=31;nB=0;falling=false;for(let i=0;i<46;i++){const x=rn(-7.6,7.6),q=rn(.6,1.7);if(Math.abs(x)<2.9)continue;const b=Bk[nB];Object.assign(b,{x,y:q*.4+rn(0,1)*rn(0,1),z:rn(-10.4,-7),w:q*1.3,h:q*.9,d:q,rx:rn(-.3,.3),ry:rn(0,3),st:1,age:9,c:rn(.7,1.15)});put(bricks,nB,b.x,b.y,b.z,b.w,b.h,b.d,b.rx,b.ry,shade(b.c));nB++}flush(bricks,nB)}
 function burst(){seed=41;falling=true;for(let i=0;i<nB;i++){const b=Bk[i];b.vx=b.x*rn(.2,.9)+rn(-2,2);b.vy=rn(1,9);b.vz=rn(2,13)*(1-Math.abs(b.x)/14);b.sp=rn(-7,7);b.st=0;b.age=0}}
 // the head breaks into blocks when it dies
 function crumble(at){seed=53;falling=true;nB=0;for(let i=0;i<110;i++){const q=rn(.6,1.8),b=Bk[nB];Object.assign(b,{x:at.x+rn(-5.5,5.5),y:Math.max(.5,at.y+rn(1,8)),z:at.z+rn(-1.5,3),w:q,h:q*rn(.6,1),d:q,vx:rn(-5,5),vy:rn(0,8),vz:rn(-1,6),rx:0,ry:0,sp:rn(-6,6),st:0,age:0,c:rn(.9,1.5)});put(bricks,nB,b.x,b.y,b.z,b.w,b.h,b.d,0,0,shade(b.c));nB++}flush(bricks,nB)}
 function stepBricks(dt){if(!falling)return;let live=0;for(let i=0;i<nB;i++){const b=Bk[i];b.age+=dt;if(!b.st){b.vy-=24*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.rx+=b.sp*dt;b.ry+=b.sp*.6*dt;if(b.y<b.h/2){b.y=b.h/2;if(b.vy<-5){b.vy*=-.3;b.vx*=.5;b.vz*=.5;b.sp*=.5}else{b.st=1;b.rx=Math.round(b.rx/1.5708)*1.5708}}}
   // what lands on the fighting floor crumbles away, the rest stays as rubble behind
   const k=b.z>-6.4||Math.abs(b.x)<6.8&&b.age>.8?clamp(1-(b.age-1.7)/.8,0,1):1;if(k>0&&(!b.st||b.age<2.6))live++;put(bricks,i,b.x,b.y*k,b.z,b.w*k,b.h*k,b.d*k,b.rx,b.ry)}
  bricks.instanceMatrix.needsUpdate=true;if(!live)falling=false}
 const cracks=mesh([[.22,2.6,.1,.2,3.6,0,K,.5],[.2,2,.1,-.9,4.9,0,K,-.7],[.2,2.4,.1,1.6,2.2,0,K,-.35],[.18,1.6,.1,-2.6,4.6,0,K,.9],[.18,2.2,.1,2.9,4.4,0,K,.8],[.16,1.7,.1,-1.6,2.3,0,K,.3],[.16,2,.1,4.4,3.6,0,K,-.9],[.16,2,.1,-4.3,3.3,0,K,-.4]],root,0,0,-9.4,false);
 const glowCrack=new THREE.MeshBasicMaterial({color:'#ffb050',toneMapped:false});
 // ---- warnings that are not circles
 const plane=new THREE.PlaneGeometry(1,1);plane.rotateX(-Math.PI/2);
 const flat=(c,op)=>{const m=new THREE.Mesh(plane,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,depthWrite:false,toneMapped:false}));m.visible=false;m.frustumCulled=false;m.renderOrder=2;world.add(m);return m};
 const band=[flat('#ff2a1a',.3),flat('#ff2a1a',.3)],posts=[flat('#8aff5a',.9),flat('#8aff5a',.9)],gapP=flat('#6aff5a',.16),half=flat('#ff2a1a',.25);
 const rect=(m,x0,y0,x1,y1,h,op)=>{m.visible=x1>x0;m.position.set(WX((x0+x1)/2),h,WZ((y0+y1)/2));m.scale.set((x1-x0)*U,1,(y1-y0)*U);m.material.opacity=op};
 // ---- the Stone Fist power: a small copy of the hand that drops from above
 const fists=[0,1,2].map(()=>{const h=buildHand(1);h.g.visible=false;h.g.scale.setScalar(.62);world.add(h.g);pose(h,1,0,-9,0);return h});
 let key=null,last='',eyeK=1,camK=0,blink=2;
 const C_EYE=['#ffe060','#ffe060','#ffa030','#ff4630'];
 const hide=()=>{root.visible=false;for(const m of[...band,...posts,gapP,half])m.visible=false};
 const v1=new THREE.Vector3(),v2=new THREE.Vector3(),mid=new THREE.Vector3();
 function seg(m,a,b){m.position.copy(a);m.lookAt(b.x+ox,b.y,b.z);m.scale.set(1,1,a.distanceTo(b))}
 function fx(Rn){let n=0;for(const f of Rn.fx)if(f.k==='fist'&&n<3){const h=fists[n++],u=clamp(f.t/.42,0,1),out=clamp((f.t-.6)/.15,0,1);h.g.visible=true;h.g.position.set(WX(f.x),lerp(7,0,u*u)+out*1.5,WZ(f.y)-.6);h.g.rotation.x=.5;h.g.scale.setScalar(.62*(1-out));ring(f.x,f.y,34,'#e8dcc0',.8*(1-u*.4));disk(f.x,f.y,34*u,'#c8b89a',.25)}for(;n<3;n++)fists[n].g.visible=false}
 function frame(Rn,t,dt,bwall){fx(Rn);const rm=Rn.room,W=Rn.wall;ox=((rm.tw&&rm.w||19)-19)*16*U/2;cg=152+ox/U;root.position.x=ox;if(!rm.tw){if(root.visible)hide();key=null;return}
  root.visible=true;if(key!==rm||!!W!==!!last){key=rm;tone.set(bwall).lerp(col.set('#8a7a78'),.45);buildRim();if(W&&!W.burst)buildWall();else pile();last=W?(W.burst?'burst':'live'):''}
  if(W&&last==='live'&&!W.burst&&nB&&Bk[0].st)buildWall();
  for(const m of[...band,...posts,gapP,half])m.visible=false;
  if(!W){head.g.visible=false;for(const h of hands){h.g.visible=false;h.arm[0].visible=h.arm[1].visible=false}cracks.visible=false;return}
  if(W.st==='intro'){const k=clamp(W.t/1.4,0,1);cracks.visible=!W.burst&&W.t>.35;if(cracks.visible){cracks.scale.set(.4+.6*k,.4+.6*k,1);cracks.material=Math.floor(t*(6+k*10))%2&&k>.5?glowCrack:stone;for(let i=0;i<8*k;i++)halo(ox+rn(-4,4),rn(1,5.5),-9.2,1+k,'#ffb050',.35*k)}}else cracks.visible=false;
  if(W.burst&&last==='live'){burst();last='burst'}
  const L=Rn.lb&&Rn.lb.e===W.head?Rn.lb:null,dying=W.st==='dead'&&!(L&&!L.burst),gone=dying&&broke===W;
  // with block effects off there is no last blow to break it, so it falls apart into bricks as before
  if(dying&&last!=='dead'){if(!gone)crumble(head.g.position);else{nB=0;bricks.count=0;bricks.visible=false}last='dead'}stepBricks(dt);
  // head
  const hd=W.head,l=W.lean,out=W.out,fl=W.flinch>0?Math.sin(t*44)*.28*Math.min(1,W.flinch):0,breathe=Math.sin(t*1.7)*.12;
  let bx=0,by=lerp(-3,.25,out)+breathe*(1-l),bz=lerp(-16,-10.6,out),rx=-.2;
  if(W.breath){const b=W.breath,k=Math.min(1,b.t/b.w);bx=b.s*2.6*k;bz+=.9*k;by-=.3*k;rx=-.05}
  if(W.st==='recoil'&&W.t<1.3){by+=Math.sin(Math.PI*W.t/1.3)*1.2;rx=-.48}
  head.g.position.set(bx+fl,lerp(by,-1.3,l),lerp(bz,-5.2,l));head.g.rotation.set(lerp(rx,-.55,l),W.breath?W.breath.s*.18:clamp((Rn.p.x-cg)/420,-.2,.2)*(1-l),l*.17+fl*.1);
  head.g.visible=out>0&&!gone&&!(dying&&W.t>.15);head.jaw.rotation.x=W.jaw*.52;
  setMat(head,hd.hitT>0?flash:hd.frz>0?frost:stone);
  blink-=dt;if(blink<0)blink=rn(2,5);const eyeC=W.flinch>0?'#ffffff':C_EYE[Math.min(3,W.round)],lookX=clamp((Rn.p.x-cg)/190,-.55,.55);
  head.eyes.forEach(({e,p},i)=>{e.material.color.set(eyeC);e.scale.y=blink<.12||W.flinch>1.4?.12:l>.5?.34+.12*Math.sin(t*5):1;p.position.x=lookX;p.position.y=clamp((Rn.p.y-130)/-400,-.2,.2)});
  if(head.g.visible){head.g.updateMatrixWorld();for(const{e}of head.eyes){v1.setFromMatrixPosition(e.matrixWorld);halo(v1.x,v1.y,v1.z+.5,3.6+Math.sin(t*5)*.3,eyeC,.4)}spot(ox+bx,3,lerp(-7,-1.5,l),9,eyeC,.55);
   if(W.breath&&W.breath.t>W.breath.w){for(let i=0;i<14;i++){const u=(t*1.9+i*.0714)%1;v1.set(bx,2,bz+3);cube(ox+lerp(v1.x,W.breath.s*(1.5+i%5*3.4),u),lerp(2,.3,u)+Math.sin(i*5+t*9)*.4,lerp(v1.z,-4+i%4*3.4,u),.35+u*.8,i%3?'#ff8a1a':'#ffe060')}halo(ox+bx+W.breath.s,2,bz+4,5,'#ff7a1a',.8)}
   else if(W.breath){const k=W.breath.t/W.breath.w;halo(ox+bx,1.8,bz+3.4,1+k*4,'#ff8a2a',.3+.5*k)}}
  // hands and arms
  W.hands.forEach((q,i)=>{const h=hands[i],down=q.down,s=h.s,a=q.a,em=W.st==='intro'?out:1;
   const sink=dying?W.t*2.4:0,wx=WX(q.cx)-ox,wz=lerp(-10.5,WZ(q.cy),em),slam=a.k==='slam'&&a.t<a.w?clamp(a.t/(a.w*.6),0,1):0;
   h.g.visible=!!W.burst&&!gone&&!(dying&&W.t>1.1);h.arm[0].visible=h.arm[1].visible=h.g.visible;if(!h.g.visible)return;
   h.g.position.set(wx+(a.k==='hold'?Math.sin(t*20)*.08:0),q.z*U*1.15-sink-(down?.55:0),wz);
   h.g.rotation.set(down?.12:a.k==='sweep'?0:slam*.35-(a.k==='grab'&&a.t<1.4?.25:0),a.k==='sweep'&&a.t>=a.w?a.dir*.85:-s*.16+clamp((Rn.p.x-q.cx)/500,-.18,.18),down?s*.22:a.k==='sweep'?0:s*slam*.15);
   let lift=0;if(a.k==='drum'&&q.finger>=0){const nx=(a.hits||[]).find(h=>!h.done),left=nx?nx.at-a.t:1;lift=left>.12?clamp((left-.12)*3,0,1):-.35}
   pose(h,down?.45:q.curl,lift,a.k==='drum'?q.finger:-9,t);
   setMat(h,down?dead:q.hitT>0?flash:q.frz>0?frost:stone);
   v1.set(s*8.4,3.6,-10.8);h.g.updateMatrixWorld();v2.set(0,1.05+q.curl*.85,-2.9);h.g.localToWorld(v2);v2.x-=ox;mid.copy(v1).add(v2).multiplyScalar(.5);mid.x+=s*1.6;mid.y+=down?-.6:2.6-slam*.4;if(down)mid.y=Math.max(.8,mid.y);
   seg(h.arm[0],v1,mid);seg(h.arm[1],mid,v2);
   if(!down){if(q.z>5){disk(q.cx,q.cy,clamp(22-q.z*.18,10,22),'#000000',.3)}if(a.k==='stuck'){if(W.round>=3){const k=.6+.4*Math.sin(t*8);ring(q.cx,q.cy,13,'#99e550',k,.12);glow(q.cx,q.cy,24,'#99e550',.4*k);cube(ox+wx,5.2+Math.sin(t*6)*.3,wz,.4,'#99e550');cube(ox+wx,4.6+Math.sin(t*6)*.3,wz,.22,'#99e550')}else if(a.imp)glow(q.cx,q.cy,26,'#cbdbfc',.5)}
    if(a.k==='hold'){ring(q.cx,q.cy,20,'#ff3a2a',.9,.1);halo(ox+wx,2,wz,6,'#ff3a2a',.3)}}});
  if(L)lastBlow(L,t);
  // warnings
  if(W.sweep){const a=W.sweep.a,k=Math.min(1,a.t/a.w),op=a.t>a.w?.14:.16+.24*k+(Math.floor(t*8)%2?.06:0);rect(band[0],16,a.y-16,a.gx-22,a.y+16,.09,op);rect(band[1],a.gx+22,a.y-16,cg*2-16,a.y+16,.09,op);rect(gapP,a.gx-22,a.y-16,a.gx+22,a.y+16,.085,.2);
   posts.forEach((m,i)=>rect(m,a.gx+(i?20:-23),a.y-18,a.gx+(i?23:-20),a.y+18,.12,.95))}
  if(W.grab){const a=W.grab.a,c=Math.floor(t*14)%2?'#ff3a2a':'#ffd040',k=Math.min(1,a.t/1);ring(a.x,a.y,19-k*3,c,1,.1);ring(a.x,a.y,24-k*5,c,.7,.1,1);disk(a.x,a.y,17*Math.min(1,a.t/1.5),'#ff3a2a',.3)}
  if(W.breath){const b=W.breath,on=b.t>b.w;rect(half,b.s<0?cg-150:cg+8,48,b.s<0?cg-8:cg+150,(rm.h||13)*16-16,.08,on?.3+.1*Math.sin(t*20):.1+.2*(b.t/b.w));half.material.color.set(on?'#ff7a1a':'#ff2a1a')}
  for(const w of W.waves){const a=Math.min(1,(w.max-w.r)/24);ring(w.x,w.y,w.r,'#f0e4c8',a,.12);ring(w.x,w.y,w.r*.93,'#a89878',a*.6,.1,1);const n=Math.min(26,Math.round(w.r/4));for(let i=0;i<n;i++){const q=i*TAU/n+w.x;cube(WX(w.x+Math.cos(q)*w.r),.25+(i%3)*.12,WZ(w.y+Math.sin(q)*w.r),.22*a+.05,'#c8bfae')}}
  for(const z of Rn.ezones)if(z.rock&&z.warn>0){const h=1+z.warn*9;cube(WX(z.x),h,WZ(z.y),1.1,'#8a8074');cube(WX(z.x)+.5,h+.8,WZ(z.y),.6,'#6a6258')}
  for(const q of W.hands){const a=q.a;if(a.k==='tear'&&a.rip){const u=clamp((a.t-1.1)/1.1,0,1),x=lerp(a.x,a.bx,u),y=lerp(a.y,a.by,u),h=1+Math.sin(u*Math.PI)*6;cube(WX(x),h,WZ(y),2,'#7a6c5c');cube(WX(x)+.7,h+.6,WZ(y),1,'#5c5048');cube(WX(x)-.6,h-.4,WZ(y)+.5,.9,'#8a7c66')}}}
 // The last blow asks for the pieces: head, jaw, hands and arms, biggest boxes first. PB is the list smash() cuts into blocks.
 let broke=null;
 function parts(W,PB){let n=0,g=0;const max=PB.length/12,take=(m,keep)=>{if(!m.visible)return;m.updateWorldMatrix(true,false);const k=m.matrixWorld.getMaxScaleOnAxis(),L=m.userData.list.slice().sort((a,b)=>b[0]*b[1]*b[2]-a[0]*a[1]*a[2]);
   for(let i=0;i<L.length&&i<keep&&n<max;i++){const q=L[i],o=n++*12;v1.set(q[3],q[4],q[5]).applyMatrix4(m.matrixWorld);col.set(q[6]);PB[o]=v1.x/U+152;PB[o+1]=Math.max(54,v1.z/U+104);PB[o+2]=Math.max(.5,v1.y/U);for(let j=0;j<3;j++)PB[o+3+j]=clamp(q[j]*k/U*.72,5,24);PB[o+6]=col.r*1.15;PB[o+7]=col.g*1.12;PB[o+8]=col.b;PB[o+9]=.07;PB[o+10]=0;PB[o+11]=0;if(i<2&&g<15)PB[o+10]=++g}};
  take(head.parts[0],44);take(head.parts[1],10);for(const h of hands){for(const m of h.parts.slice(0,12))take(m,2);for(const m of h.arm)take(m,1)}broke=W;return n}
 // while the blow lands: the whole creature shudders, light breaks out of it, then it is gone
 function lastBlow(L,t){if(L.burst)return;const u=Math.min(1,L.t/L.hit),amp=.04+.28*u*u,jx=Math.sin(L.t*83)*amp,jz=Math.cos(L.t*97)*amp;head.g.position.x+=jx;head.g.position.z+=jz;for(const h of hands){h.g.position.x-=jx;h.g.position.z-=jz}
  const lit=u>.6&&Math.floor(L.t*(6+u*16))%2;if(lit){setMat(head,flash);for(const h of hands)setMat(h,flash)}
  const c=head.g.position,y=c.y+4;halo(ox+c.x,y,c.z+3,3+u*u*12,L.col,.15+.5*u);if(u>.35){const q=(u-.35)/.65;for(let i=0;i<11;i++){const a=i*2.39+L.t*.5,dx=Math.cos(a),dy=Math.abs(Math.sin(a*1.7))*.8+.1,l=4+q*q*(6+i%3*2);line(ox+c.x+dx*2,y+dy,c.z+2.5,ox+c.x+dx*l,y+dy*l*.7,c.z+2.5,.05+.12*q,i%2?'#fff4d0':L.col,.25+.5*q)}}}
 // the figure for the cut scene: the head alone
 function portrait(){const g=new THREE.Group(),inner=new THREE.Group(),h=buildHead();h.g.position.y=.2;inner.add(h.g);g.add(inner);let tm=0;
  return{g,in:inner,ms:[],p:{},rig:0,th:9,tw:15,step(dt){tm+=dt;h.jaw.rotation.x=.06+Math.max(0,Math.sin(tm*5))*.18;h.g.rotation.x=Math.sin(tm*1.3)*.04},mat(){},free(){g.removeFromParent()}}}
 // once, while loading: show everything so the graphics code is ready before the first burst
 function warm(on){root.visible=on;head.g.visible=on;for(const h of[...hands,...fists]){h.g.visible=on}for(const h of hands)h.arm[0].visible=h.arm[1].visible=on;if(on){buildWall();buildRim();cracks.visible=true;for(const m of[...band,...posts,gapP,half])m.visible=true}else{hide();cracks.visible=false;nB=0;bricks.count=rim.count=0;key=null;last=''}}
 return{frame,warm,portrait,parts,hide(){hide();for(const h of fists)h.g.visible=false;key=null;last=''}}}
