// The spectacle of v3.7 in 3D: monsters breaking into their own blocks, the last blow on a boss, and the hush over a
// rare drop. The rules (and the physics of the blocks) live in ../index.html; this file samples models and draws.
import * as THREE from 'three';
const U=.11,HW=152,HH=104,TAU=Math.PI*2; // the same scale and middle as game3d.js

export function makeJuice({world,views,api,fx:FX}){
/* ---------- the blocks: one instanced mesh, filled from the pool in the rules ---------- */
const N=api.DB_MAX,D=api.DB,geo=new THREE.BoxGeometry(1,1,1),glowA=new THREE.InstancedBufferAttribute(new Float32Array(N),1);glowA.setUsage(THREE.DynamicDrawUsage);geo.setAttribute('aG',glowA);
const mat=new THREE.MeshLambertMaterial();
// Low blocks write the depth of the floor under them, so warning rings and beams drawn afterwards always show on top.
mat.onBeforeCompile=s=>{s.vertexShader='attribute float aG;varying float vG;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
vG=aG;
{vec4 wq=modelMatrix*instanceMatrix*vec4(transformed,1.);if(wq.y<.6){vec3 rd=wq.xyz-cameraPosition;float tf=(.006-cameraPosition.y)/rd.y;vec4 fp=projectionMatrix*viewMatrix*vec4(cameraPosition+rd*tf,1.);gl_Position.z=mix(fp.z/fp.w,gl_Position.z/gl_Position.w,.012)*gl_Position.w;}}`);
 s.fragmentShader='varying float vG;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vG;')};
mat.customProgramCacheKey=()=>'debris';
const mesh=new THREE.InstancedMesh(geo,mat,N);mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);mesh.setColorAt(0,new THREE.Color(1,1,1));mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);mesh.frustumCulled=false;mesh.count=0;mesh.visible=false;world.add(mesh);
const o=new THREE.Object3D(),col=new THREE.Color();
function debris(){let n=0;const im=mesh.instanceMatrix,ic=mesh.instanceColor;
 for(let i=0;i<N;i++){if(D.t[i]>=D.life[i])continue;const left=D.life[i]-D.t[i],f=left<.55?left/.55:1,pop=D.t[i]<.08?1+(.08-D.t[i])*2:1;
  o.position.set((D.x[i]-HW)*U,D.h[i]*U*(.35+.65*f),(D.y[i]-HH)*U);o.rotation.set(D.rx[i],D.ry[i],D.rz[i]);const s=U*f*pop;o.scale.set(D.sx[i]*s,D.sy[i]*s,D.sz[i]*s);o.updateMatrix();
  mesh.setMatrixAt(n,o.matrix);mesh.setColorAt(n,col.setRGB(D.r[i],D.g[i],D.b[i]));glowA.array[n]=D.gl[i];n++}
 mesh.count=n;mesh.visible=n>0;if(!n)return;im.clearUpdateRanges();im.addUpdateRange(0,n*16);im.needsUpdate=true;ic.clearUpdateRanges();ic.addUpdateRange(0,n*3);ic.needsUpdate=true;glowA.clearUpdateRanges();glowA.addUpdateRange(0,n);glowA.needsUpdate=true}

/* ---------- reading the models: every little box a monster is built from ---------- */
// The pixels of a texture, read once.
const texels=new Map();
function pixels(tex){if(!tex||!tex.image)return null;let d=texels.get(tex.image);if(d===undefined){d=null;try{const im=tex.image,c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);d={p:g.getImageData(0,0,c.width,c.height).data,w:c.width,h:c.height}}catch(e){console.warn('debris texture',e)}texels.set(tex.image,d)}return d}
const lin=v=>v<=10?v/3294.6:Math.pow((v/255+.055)/1.055,2.4);
// Split a mesh into its separate boxes (parts that do not touch), with size, middle and color. Kept per geometry and texture.
const cache=new WeakMap();
function boxes(m){const g=m.geometry,mt=Array.isArray(m.material)?m.material[0]:m.material,tex=m.userData.tex||(m.userData.tex=mt&&mt.map||null),emi=mt&&mt.emissiveMap||null;let per=cache.get(g);if(!per)cache.set(g,per=new Map());const key=tex?tex.image:null;let out=per.get(key);if(out)return out;out=[];per.set(key,out);
 const pos=g.attributes.position;if(!pos)return out;const uv=g.attributes.uv,ix=g.index,n=pos.count,up=new Int32Array(n),find=i=>{while(up[i]!==i)i=up[i]=up[up[i]];return i},join=(a,b)=>{a=find(a);b=find(b);if(a!==b)up[b]=a};
 const seen=new Map();for(let i=0;i<n;i++){up[i]=i;const k=Math.round(pos.getX(i)*500)+','+Math.round(pos.getY(i)*500)+','+Math.round(pos.getZ(i)*500),j=seen.get(k);if(j===undefined)seen.set(k,i);else join(j,i)}
 const tri=ix?ix.count:n;for(let i=0;i+2<tri;i+=3){const a=ix?ix.getX(i):i,b=ix?ix.getX(i+1):i+1,c=ix?ix.getX(i+2):i+2;join(a,b);join(b,c)}
 const px=pixels(tex),pe=pixels(emi),sw=g.attributes.skinWeight,si=g.attributes.skinIndex,base=mt&&mt.color?mt.color:null,by=new Map();
 const at=(d,i)=>{const u=uv.getX(i),v=uv.getY(i),x=Math.min(d.w-1,Math.max(0,Math.floor((u-Math.floor(u))*d.w))),y=Math.min(d.h-1,Math.max(0,Math.floor((v-Math.floor(v))*d.h)));return(y*d.w+x)*4};
 for(let i=0;i<n;i++){const r=find(i);let q=by.get(r);if(!q)by.set(r,q={lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9],c:[0,0,0],e:0,n:0,bone:0,bw:-1});const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);if(x<q.lo[0])q.lo[0]=x;if(y<q.lo[1])q.lo[1]=y;if(z<q.lo[2])q.lo[2]=z;if(x>q.hi[0])q.hi[0]=x;if(y>q.hi[1])q.hi[1]=y;if(z>q.hi[2])q.hi[2]=z;
  if(px&&uv){const k=at(px,i);q.c[0]+=lin(px.p[k]);q.c[1]+=lin(px.p[k+1]);q.c[2]+=lin(px.p[k+2])}else{q.c[0]+=.45;q.c[1]+=.43;q.c[2]+=.42}if(pe&&uv){const k=at(pe,i);q.e+=(pe.p[k]+pe.p[k+1]+pe.p[k+2])/765}q.n++;
  if(si&&sw){for(let j=0;j<4;j++){const w=sw.getComponent(i,j);if(w>q.bw){q.bw=w;q.bone=si.getComponent(i,j)}}}}
 for(const q of by.values()){const s=[q.hi[0]-q.lo[0],q.hi[1]-q.lo[1],q.hi[2]-q.lo[2]],v=Math.max(.02,s[0])*Math.max(.02,s[1])*Math.max(.02,s[2]);out.push({m:new THREE.Vector3((q.lo[0]+q.hi[0])/2,(q.lo[1]+q.hi[1])/2,(q.lo[2]+q.hi[2])/2),s,v,c:[q.c[0]/q.n*(base?base.r:1),q.c[1]/q.n*(base?base.g:1),q.c[2]/q.n*(base?base.b:1)],g:Math.min(1,q.e/q.n),bone:q.bone})}
 out.sort((a,b)=>b.v-a.v);if(out.length>48)out.length=48;return out}
// Which rigid piece a box belongs to: 1 head, 2 and 3 arms, 4 and 6 weapons and wings, 7 up: caps, gears and the like. 0 is loose.
const PART={head:1,armL:2,armR:3,wingL:5,wingR:6,cap:7,lid:7,gear:8,ring2:8,tail:9,jaw:10,eye:11,ball:11};
const boneGroup=n=>/^head|jaw/i.test(n)?1:/(arm|wrist|hand)\.?l$/i.test(n)?2:/(arm|wrist|hand)\.?r$/i.test(n)?3:/slot|weapon/i.test(n)?4:0;
const V=new THREE.Vector3(),S=new THREE.Vector3(),M=new THREE.Matrix4(),M2=new THREE.Matrix4();
let cnt=0,yaw=0;const PB=api.PB,PB_N=PB.length/12;
function put(p,mx,q,grp){if(cnt>=PB_N)return;const e=mx.elements,kx=Math.hypot(e[0],e[1],e[2]),ky=Math.hypot(e[4],e[5],e[6]),kz=Math.hypot(e[8],e[9],e[10]);if(kx<1e-4)return;V.copy(p).applyMatrix4(mx);
 // sizes along the model's own axes, so the turn of the monster does not smear them
 const c=Math.abs(Math.cos(yaw)),s=Math.abs(Math.sin(yaw)),ax=Math.abs(e[0])*q.s[0]+Math.abs(e[4])*q.s[1]+Math.abs(e[8])*q.s[2],ay=Math.abs(e[1])*q.s[0]+Math.abs(e[5])*q.s[1]+Math.abs(e[9])*q.s[2],az=Math.abs(e[2])*q.s[0]+Math.abs(e[6])*q.s[1]+Math.abs(e[10])*q.s[2],d=Math.max(.35,c*c-s*s),wx=Math.max(q.s[0]*kx*.6,(ax*c-az*s)/d),wz=Math.max(q.s[2]*kz*.6,(az*c-ax*s)/d);
 const k=cnt++*12;PB[k]=V.x/U+HW;PB[k+1]=V.z/U+HH;PB[k+2]=Math.max(.5,V.y/U);PB[k+3]=Math.max(1,Math.min(wx,ax)/U);PB[k+4]=Math.max(1,ay/U);PB[k+5]=Math.max(1,Math.min(wz,az)/U);PB[k+6]=q.c[0];PB[k+7]=q.c[1];PB[k+8]=q.c[2];PB[k+9]=q.g;PB[k+10]=grp;PB[k+11]=yaw}
function take(m,grp){if(!m.isMesh||m.userData.fx||!m.visible)return;const L=boxes(m);if(m.isSkinnedMesh){const sk=m.skeleton;let last=-1,g=0;for(const q of L){const b=sk.bones[q.bone];if(!b)continue;if(q.bone!==last){last=q.bone;M.multiplyMatrices(b.matrixWorld,sk.boneInverses[q.bone]);M2.multiplyMatrices(m.bindMatrixInverse,M);M.multiplyMatrices(M2,m.bindMatrix);M2.multiplyMatrices(m.matrixWorld,M);g=boneGroup(b.name)}put(q.m,M2,q,g)}}else for(const q of L)put(q.m,m.matrixWorld,q,grp)}
// The pieces of one monster, read from the model on screen right now. Returns how many, 0 when it has no model.
function parts(e){const v=views.get(e);if(!v||!v.g)return 0;cnt=0;yaw=v.g.rotation.y;v.g.updateMatrixWorld(true);
 if(v.ms){if(v.p){for(const k in v.p)take(v.p[k],PART[k]||0)}else for(const q of v.ms){const m=q[0];take(m,m.isSkinnedMesh?0:4)}}
 else v.g.traverse(m=>take(m,0));
 if(v.seg)for(const m of v.seg){if(m.visible){m.updateMatrixWorld(true);yaw=m.rotation.y;take(m,0)}}
 if(v.heads){v.heads.forEach((h,i)=>{if(h.visible){h.updateMatrixWorld(true);yaw=h.rotation.y;for(const m of h.children)take(m,12+Math.min(i,3))}})}
 return cnt}

// Read the models a little each frame while a room is still fresh, so the first kill of a kind costs nothing extra.
const read=new WeakSet();
function warmUp(){const t0=performance.now();for(const v of views.values()){if(!v||!v.g||read.has(v))continue;let all=true;const go=m=>{if(!all||!m.isMesh||m.userData.fx||!m.geometry||m.isInstancedMesh)return;if(performance.now()-t0>1.5){all=false;return}boxes(m)};
  v.g.traverse(go);if(v.seg)for(const q of v.seg)q.traverse(go);if(v.heads)for(const q of v.heads)q.traverse(go);if(!all)return;read.add(v)}}

/* ---------- the last blow: a low slow turn round the boss, then cracks of light before it bursts ---------- */
const ease=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},cp=new THREE.Vector3(),ct=new THREE.Vector3(),tg=new THREE.Vector3(),vr=new THREE.Vector3(),vu=new THREE.Vector3(),vd=new THREE.Vector3(),UP=new THREE.Vector3(0,1,0);
// Where the film camera stands at time t of the sequence (into cp), and what it looks at (into ct).
function filmAt(Rn,t){const L=Rn.lb,p=Rn.p,bx=(L.x-HW)*U,bz=(L.y-HH)*U,px=(p.x-HW)*U,pz=(p.y-HH)*U,sep=Math.hypot(px-bx,pz-bz);
 // after the burst it drifts back so the hero and the loot are in the picture too
 const k=ease((t-L.hit-.15)/(L.full?.9:.4))*(L.full?1:.6),d=8+L.r*.2+k*Math.max(1.5,sep*.75),a=(L.full?-.5:-.15)+(L.full?.9:.3)*ease(t/L.dur),el=.4+k*.16;
 ct.set(bx+(px-bx)*k*.55,.6+L.r*U*(1-k*.6),bz+(pz-bz)*k*.55);
 cp.set(ct.x+Math.sin(a)*Math.cos(el)*d,ct.y+Math.sin(el)*d,ct.z+Math.cos(a)*Math.cos(el)*d);if(!Rn.room.w)cp.x=Math.max(-15.5,Math.min(15.5,cp.x))}
function blowCam(Rn,cam,look){const L=Rn.lb;if(!L)return;const w=Math.min(ease(L.t/(L.full?.75:.3)),ease((L.dur-L.t)/(L.full?.75:.32)))*(L.full?1:.5);
 filmAt(Rn,L.t);cam.position.lerp(cp,w);tg.set(look.x,.7,look.z).lerp(ct,w);cam.lookAt(tg);cam.updateMatrixWorld()}
// cracks: jagged paths over the front of the boss, found once by looking at its boxes from where the camera will be
const CR={L:null,x:0,z:0,s:1,cy:1,list:[]};
function hitBoxes(n,from,dir){let best=1e9;for(let i=0;i<n;i++){const k=i*12,c=[(PB[k]-HW)*U,PB[k+2]*U,(PB[k+1]-HH)*U],h=[PB[k+3]*U/2,PB[k+4]*U/2,PB[k+5]*U/2],o=[from.x,from.y,from.z],d=[dir.x,dir.y,dir.z];let a=-1e9,b=1e9;
  for(let j=0;j<3;j++){const q=1/(d[j]||1e-6),t0=(c[j]-h[j]-o[j])*q,t1=(c[j]+h[j]-o[j])*q;a=Math.max(a,Math.min(t0,t1));b=Math.min(b,Math.max(t0,t1))}if(a<=b&&a>0&&a<best)best=a}return best<1e9?best:0}
function findCracks(Rn,n){const L=Rn.lb;CR.list.length=0;filmAt(Rn,L.hit*.7);const eye=cp.clone();let lo=1e9,hi=-1e9,wide=0;const bx=(L.x-HW)*U,bz=(L.y-HH)*U;
 for(let i=0;i<n;i++){const k=i*12;lo=Math.min(lo,PB[k+2]-PB[k+4]/2);hi=Math.max(hi,PB[k+2]+PB[k+4]/2);wide=Math.max(wide,Math.abs(PB[k]-L.x)+PB[k+3]/2)}
 const cy=n?(lo+hi)/2*U:L.r*U,H=n?(hi-lo)*U/2:L.r*U,W=Math.min(n?wide*U:L.r*U,H*1.4);CR.cy=cy;CR.r=Math.max(H,W);
 vd.set(bx,cy,bz).sub(eye).normalize();vr.crossVectors(vd,UP).normalize();vu.crossVectors(vr,vd);
 for(let c=0;c<6;c++){const pts=[];let a=c*TAU/6+Math.random()*.5,x=Math.cos(a)*W*.14,y=Math.sin(a)*H*.14;
  for(let s=0;s<6;s++){tg.set(bx,cy,bz).addScaledVector(vr,x).addScaledVector(vu,y).sub(eye).normalize();const t=hitBoxes(n,eye,tg);if(t)pts.push(eye.clone().addScaledVector(tg,t-.32));a=c*TAU/6+(s%2?1:-1)*(.35+Math.random()*.7);x+=Math.cos(a)*W*.27;y+=Math.sin(a)*H*.27}
  if(pts.length>1)CR.list.push(pts)}}
// Called from the monster pass: holds the boss on screen, shaking and lighting up, until the burst.
function blowFoe(Rn,t){const L=Rn.lb;if(!L)return;const bx=(L.x-HW)*U,bz=(L.y-HH)*U;
 if(L.burst){const u=(L.t-L.hit)/(L.full?.6:.3);if(u<1){const f=1-u;FX.halo(bx,CR.cy,bz,3+u*(L.full?16:8),'#fff4d0',f*.9);FX.halo(bx,CR.cy,bz,2+u*7,L.col,f);FX.line(bx,0,bz,bx,14,bz,(L.full?1:.5)*f*f,L.col,f*.45);FX.line(bx,0,bz,bx,14,bz,(L.full?.3:.15)*f*f,'#fff4d0',f*.7)}return}
 const v=views.get(L.e);if(!v)return;v.keep=1;v.g.visible=true;const u=Math.min(1,L.t/L.hit),amp=.02+.1*u*u;
 if(CR.L!==L){CR.L=L;CR.x=v.g.position.x;CR.z=v.g.position.z;CR.s=v.g.scale.x;const n=parts(L.e);findCracks(Rn,n)}
 const jx=Math.sin(L.t*83)*amp,jz=Math.cos(L.t*97)*amp;v.g.position.x=CR.x+jx;v.g.position.z=CR.z+jz;v.g.scale.setScalar(CR.s*(1+.07*u*u));
 v.mat(u>.8&&Math.floor(L.t*(6+u*16))%2?(v.rig?FX.flashS:FX.flashM):null);
 for(let c=0;c<CR.list.length;c++){const P=CR.list[c],grow=Math.max(0,u*1.5-c*.05)*(P.length-1);for(let s=0;s<P.length-1&&s<grow;s++){const a=P[s],b=P[s+1],k=Math.min(1,grow-s),x=a.x+(b.x-a.x)*k,y=a.y+(b.y-a.y)*k,z=a.z+(b.z-a.z)*k;
   const thin=1-s*.14;FX.line(a.x+jx,a.y,a.z+jz,x+jx,y,z+jz,(.09+.06*u)*thin,L.col,.6);FX.line(a.x+jx,a.y,a.z+jz,x+jx,y,z+jz,(.03+.025*u)*thin,'#fff8d8',1)}}
 FX.halo(bx,CR.cy,bz,1+u*u*(L.full?7:4),L.col,.15+.55*u);
 // light breaking out
 if(u>.4){const q=(u-.4)/.6;for(let i=0;i<9;i++){const a=i*2.39+L.t*.5,e=Math.sin(i*5.7)*.8,c=Math.cos(e),l=CR.r+q*q*(3.5+(i%3)*1.6),dx=Math.cos(a)*c,dy=Math.abs(Math.sin(e))+.15,dz=Math.sin(a)*c;const mx=bx+dx*l*.62,my=CR.cy+dy*l*.62,mz=bz+dz*l*.62,c2=i%2?'#fff4d0':L.col;FX.line(bx+dx*CR.r*.5,CR.cy+dy*CR.r*.3,bz+dz*CR.r*.5,mx,my,mz,.03+.06*q,c2,.2+.35*q);FX.line(mx,my,mz,bx+dx*l,CR.cy+dy*l,bz+dz*l,.02+.03*q,c2,.1+.2*q)}}
 FX.ring(L.x,L.y,L.r*(4.5-3.2*u),L.col,.15+.4*u,.1,1)}

/* ---------- the hush: a column of light in the item's color, rings on the floor, and the item itself turning above it ---------- */
const HU={key:null,g:null,mats:[],icon:false};
function hushDrop(){if(HU.g)HU.g.removeFromParent();for(const m of HU.mats)m.dispose();HU.g=null;HU.key=null;HU.mats=[];HU.icon=false}
// Returns how far the lights should be down, 0 to 1.
function hush(Rn,t){const H=Rn.hush,f=H&&H.room===Rn.room?H.f:null;if(!f||H.k<=0&&H.st!=='play'){if(HU.key)hushDrop();return 0}
 if(HU.key!==f){hushDrop();HU.key=f;FX.itemModel(f.it).then(m=>{if(HU.key!==f){if(m)for(const q of m.mats)q.dispose();return}if(!m){HU.icon=true;return}HU.g=m.g;HU.mats=m.mats;m.g.visible=false;world.add(m.g)}).catch(()=>{if(HU.key===f)HU.icon=true})}
 const k=H.k,big=f.it.rar>=6,x=(f.x-HW)*U,z=(f.y-HH)*U,c=api.hushCol(f.it),w=(big?1.9:1.1)*(.9+.1*Math.sin(t*5)),y=big?3.2:2.8,grow=ease(H.st==='play'?H.t/.45:1);
 const by=y+Math.sin(H.t*2.2)*.14,top=16*grow;
 // the column leaves a gap where the item floats, so it is never washed out
 if(by+2.2<top){FX.line(x,by+2.2,z,x,top,z,w*1.3,c,.07*k);FX.line(x,by+2.2,z,x,top,z,w*.6,c,.12*k);FX.line(x,by+2.2,z,x,top,z,w*.12,'#fff8e8',.45*k)}
 if(by>2.2){FX.line(x,0,z,x,by-1.8,z,w*.32,c,.2*k);FX.line(x,0,z,x,by-1.8,z,w*.08,'#fff8e8',.4*k)}else FX.line(x,0,z,x,1,z,w*.2,c,.2*k)
 for(let i=0;i<(big?4:2);i++){const u=(H.t*.7+i/(big?4:2))%1;FX.ring(f.x,f.y,(big?10:7)+u*(big?44:28),c,(1-u)*k*.8,.11,1)}
 FX.ring(f.x,f.y,big?15:11,c,k,.12);FX.spot(x,1.6,z,big?11:8,c,k*(big?1:.75));
 for(let i=0;i<(big?30:14);i++){const u=(H.t*.45+i*.137)%1,a=i*2.4+H.t*(i%2?1.1:-.8),r=(.5+(i%4)*.34)*(big?1.4:1);FX.cube(x+Math.cos(a)*r,.1+u*(big?7:5),z+Math.sin(a)*r,(big?.14:.11)*(1-u)+.03,i%3?c:'#fff8e8',k)}
 if(big){for(let i=0;i<6;i++){const a=H.t*.9+i*TAU/6;FX.line(x,.1,z,x+Math.cos(a)*5,.1,z+Math.sin(a)*5,.1,c,.35*k)}}
 FX.halo(x,by,z,(big?7:5)*(.6+.4*grow),c,.16*k);
 if(HU.g){HU.g.visible=k>.02;HU.g.position.set(x,by,z);HU.g.rotation.y=H.t*1.7+.5;HU.g.scale.setScalar(Math.max(.01,grow*(big?1.25:1)*(H.st==='play'?1:k)))}else if(HU.icon)FX.icon(f.it,x,by,z,2.3*k*(big?1.2:1));
 return k}

return{warmUp,debris,parts,mesh,boxes,blowCam,blowFoe,hush}}
