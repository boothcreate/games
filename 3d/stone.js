// Old dungeon masonry, built in code: rough blocks, moss, vines, arch and gate. Everything merges into a few draws.
import * as THREE from 'three';
import {mergeGeometries} from './lib/BufferGeometryUtils.js';
const stoneT={};
// once a static mesh is on the graphics chip, its copy in memory isn't needed
export function lean(g){g.computeBoundingSphere();const drop=function(){this.array=new this.array.constructor(0)};for(const k in g.attributes)g.attributes[k].onUpload(drop)}
const PXU=11; // stone pixels per world unit
export function masonry(rr,opt={}){
 const tone=opt.tone||[.62,.585,.54],mossTint=opt.mossTint||[.30,.36,.17];let FR=null; // FR: where the next blocks are placed (used for arches on any wall)
 const pos=[],nor=[],uv=[],col=[],cubes=[],V=THREE.Vector3,a=new V(),b=new V(),n=new V(),q=new THREE.Color();
 const ctr=new V(),kit=opt.kit;const tri=(A,B,C,c,ou,ov)=>{a.subVectors(B,A);b.subVectors(C,A);n.crossVectors(a,b).normalize();if(n.x*(A.x+B.x+C.x-3*ctr.x)+n.y*(A.y+B.y+C.y-3*ctr.y)+n.z*(A.z+B.z+C.z-3*ctr.z)<0){[B,C]=[C,B];n.negate()}if(kit&&(n.y<-.4||opt.cull&&n.x*opt.cull[0]+n.z*opt.cull[1]<-.35))return;const ax=Math.abs(n.x),ay=Math.abs(n.y),az=Math.abs(n.z);for(const p of[A,B,C]){pos.push(p.x,p.y,p.z);nor.push(n.x,n.y,n.z);const[u,v]=ax>ay&&ax>az?[p.z,p.y]:ay>az?[p.x,p.z]:[p.x,p.y];uv.push(u*PXU/64+ou,v*PXU/64+ov);const k=.8+.2*Math.min(1,Math.max(0,p.y/2.6));kit?col.push(c.r*k,c.g,c.b):col.push(c.r*k,c.g*k,c.b*k)}};
 // one hewn block: chamfered, slightly crooked, its own shade of stone
 function block(x,y,z,w,h,d,o={}){ctr.set(x,y,z);if(FR)ctr.applyMatrix4(FR);const ch=Math.min(.11,w*.16,h*.2,d*.2)*(o.ch??1),j=(o.j??.045),P={},m=new THREE.Matrix4().makeRotationY(o.ry||0);if(o.rz)m.multiply(new THREE.Matrix4().makeRotationZ(o.rz));m.setPosition(x,y,z);if(FR)m.premultiply(FR);
  for(const X of[-1,1])for(const Y of[-1,1])for(const Z of[-1,1]){const jx=(rr()-.5)*j*2,jy=(rr()-.5)*j*2,jz=(rr()-.5)*j*2,cx=X*w/2+jx,cy=Y*h/2+jy,cz=Z*d/2+jz;P[[X,Y,Z]]=[new V(cx,cy-Y*ch,cz-Z*ch),new V(cx-X*ch,cy,cz-Z*ch),new V(cx-X*ch,cy-Y*ch,cz)].map(p=>p.applyMatrix4(m))}
  const t=.72+rr()*.5,warm=rr();q.setRGB(tone[0]*t+.05*warm,tone[1]*t+.02*warm,tone[2]*t);if(o.c)q.set(o.c).multiplyScalar(t);if(!o.c&&rr()<(o.moss??.16))q.lerp(new THREE.Color(...mossTint),.35+rr()*.35);if(kit)q.setRGB(o.dark?t*.25:t*.98,rr()<(o.moss??.16)?.35+rr()*.4:0,warm);const c=q.clone(),e=c.clone();if(kit)e.r*=.58;else e.multiplyScalar(.6);const ou=rr(),ov=rr();
  const quad=(A,B,C,D,k)=>{tri(A,B,C,k,ou,ov);tri(A,C,D,k,ou,ov)},g=(X,Y,Z,i)=>P[[X,Y,Z]][i];
  quad(g(1,-1,1,0),g(1,-1,-1,0),g(1,1,-1,0),g(1,1,1,0),c);quad(g(-1,-1,-1,0),g(-1,-1,1,0),g(-1,1,1,0),g(-1,1,-1,0),c);
  quad(g(-1,1,1,1),g(1,1,1,1),g(1,1,-1,1),g(-1,1,-1,1),c);
  quad(g(-1,-1,1,2),g(1,-1,1,2),g(1,1,1,2),g(-1,1,1,2),c);quad(g(1,-1,-1,2),g(-1,-1,-1,2),g(-1,1,-1,2),g(1,1,-1,2),c);
  for(const Y of[-1,1])for(const Z of[-1,1]){const Q=[g(-1,Y,Z,1),g(1,Y,Z,1),g(1,Y,Z,2),g(-1,Y,Z,2)];if(Y*Z<0)Q.reverse();quad(...Q.reverse(),e)}
  for(const X of[-1,1])for(const Z of[-1,1]){const Q=[g(X,-1,Z,0),g(X,1,Z,0),g(X,1,Z,2),g(X,-1,Z,2)];if(X*Z<0)Q.reverse();quad(...Q,e)}
  for(const X of[-1,1])for(const Y of[-1,1]){const Q=[g(X,Y,-1,0),g(X,Y,1,0),g(X,Y,1,1),g(X,Y,-1,1)];if(X*Y<0)Q.reverse();quad(...Q,e)}
  for(const X of[-1,1])for(const Y of[-1,1])for(const Z of[-1,1]){const T=[g(X,Y,Z,0),g(X,Y,Z,1),g(X,Y,Z,2)];if(X*Y*Z<0)T.reverse();tri(...T,e,ou,ov)}
 }
 // a clump of growth: a tiny cube, drawn straight into the wall's mesh
 const leafy=(x,y,z,s,h)=>{const v=.55+rr()*.7,m=1.2+rr()*.8,a=s/2,b=h/2,F=[[[-a,b,a],[a,b,a],[a,b,-a],[-a,b,-a],0,1,0,1.25],[[-a,-b,a],[a,-b,a],[a,b,a],[-a,b,a],0,0,1,.9],[[a,-b,a],[a,-b,-a],[a,b,-a],[a,b,a],1,0,0,.75],[[-a,-b,-a],[-a,-b,a],[-a,b,a],[-a,b,-a],-1,0,0,.75]];for(const f of F)for(const i of[0,1,2,0,2,3]){pos.push(x+f[i][0],y+f[i][1],z+f[i][2]);nor.push(f[4],f[5],f[6]);uv.push(0,0);col.push(v*f[7],m,0)}};
 const fv=new V(),cube=(x,y,z,s,c,sy)=>{if(FR){fv.set(x,y,z).applyMatrix4(FR);x=fv.x;y=fv.y;z=fv.z}if(kit){leafy(x,y,z,s,sy||s);return}cubes.push([x,y,z,s,c,sy||s])};
 const GREEN=opt.green||['#56702c','#6f8a34','#3f5a26','#87983e'];
 // creeping moss: little clumps along a horizontal edge, trailing down. (fx,fz) points out of the wall
 function moss(x,y,z,w,fx,fz,n){n=Math.round(n*2.1);for(let i=0;i<n;i++){const u=(rr()-.5)*w,s=.05+rr()*.11,dn=rr()**2*.75;cube(x+(fx?0:u)+fx*.03,y-dn,z+(fx?u:0)+fz*.03,s,GREEN[Math.floor(rr()*4)],s*(.7+rr()))}}
 function vine(x,y,z,fx,fz,len){let u=0;for(let t=0;t<len;t+=.17){u+=(rr()-.5)*.14;const s=.055+rr()*.03;cube(x+(fx?0:u)+fx*.06,y-t,z+(fx?u:0)+fz*.06,s,'#4a4226',.2);if(rr()<.55)cube(x+(fx?0:u+(rr()-.5)*.3)+fx*.1,y-t,z+(fx?u+(rr()-.5)*.3:0)+fz*.1,.07+rr()*.06,GREEN[Math.floor(rr()*4)])}}
 // a run of courses. dir 'x' or 'z'; holes: [from,to,height] left open
 function wall(dir,at,from,to,face,o={}){const H=o.h||[.95,.8,.9,.75,.85,.6];let y=0;H.forEach((h,r)=>{let u=from-(r%2?.5:0)-rr()*.4;while(u<to){let w=1+rr()*1.25;let s=Math.max(u,from),e=Math.min(u+w,to);if(to-e<.45)e=to;const hole=(o.holes||[]).find(k=>y<k[2]-.15&&e>k[0]&&s<k[1]);if(hole){if(s<hole[0]-.25)e=hole[0];else if(e>hole[1]+.25)s=hole[1];else{u=e;continue}}
    if(e-s>.12){const d=1.1+rr()*.3-(r===0?-.12:0),out=face*((rr()-.5)*.14-(d/2-.02)+(r===0?.10:0)),c=(s+e)/2;dir==='x'?block(c,y+h/2,at+out,e-s-.05,h-.045,d):block(at+out,y+h/2,c,d,h-.045,e-s-.05);
     if(rr()<.26){const f=face*(r===0?.16:.06);dir==='x'?moss(c,y+h,at+f,e-s,0,face,4+rr()*7):moss(at+f,y+h,c,e-s,face,0,4+rr()*7)}}
    u=e}y+=h})}
 function pillar(x,z,s=1.5,h=3.7,o={}){block(x,.17,z,s+.6,.36,s+.6);block(x,.45,z,s+.3,.24,s+.3);let y=.57;const top=h-.62;while(y<top-.1){const q=Math.min(.62+rr()*.35,top-y),sp=rr();if(sp<.5){const k=.38+rr()*.24;block(x-s/2+s*k/2,y+q/2,z,s*k-.03,q-.04,s);block(x+s/2-s*(1-k)/2,y+q/2,z,s*(1-k)-.03,q-.04,s)}else block(x,y+q/2,z,s,q-.04,s);y+=q}
  block(x,y+.14,z,s+.3,.28,s+.3);block(x,y+.44,z,s+.62,.32,s+.62);if(o.moss!==0){moss(x,y+.6,z+s/2+.3,s+.5,0,1,14);moss(x+s/2+.3,y+.6,z,s+.5,1,0,8);moss(x-s/2-.3,y+.6,z,s+.5,-1,0,8);moss(x,.62,z+s/2+.15,s,0,1,7);if(rr()<.8)vine(x+(rr()-.5)*s,y+.3,z+s/2+.28,0,1,1.4+rr()*1.4)}return y+.6}
 const frame=(x,z,r)=>{FR=x==null?null:new THREE.Matrix4().makeRotationY(r).setPosition(x,0,z)};
 function arch(w=2.75,b=2.35){for(const k of[-1,1])for(let i=0;i<4;i++)block(k*(w+.05),.32+i*.6,.2,.72+rr()*.12,.58,.9,{moss:.3});const n=11;for(let i=0;i<n;i++){const a=Math.PI*(i+.5)/n;block(Math.cos(a)*(w+.02),b+Math.sin(a)*1.45,.2,.66,.76,.92,{rz:a-Math.PI/2,j:.03,moss:.35})}block(0,b+1.55,.34,.9,.95,.9,{j:.02});moss(0,b+1.2,.75,w*2,0,1,18)}
 function build(scene){const g=new THREE.BufferGeometry();for(const[k,d,s]of[['position',pos,3],['normal',nor,3],['uv',uv,2],['color',col,3]])g.setAttribute(k,new THREE.Float32BufferAttribute(d,s));
  if(!stoneT.t){// grainy, chipped stone, drawn as pixels to match the floor
  const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),im=x.createImageData(64,64),lv=new Float32Array(4096).fill(.86);const blot=(k,r,v)=>{for(let i=0;i<k;i++){const X=rr()*64,Y=rr()*64,R=r*(.5+rr());for(let p=0;p<4096;p++){let dx=Math.abs(p%64-X),dy=Math.abs((p>>6)-Y);dx=Math.min(dx,64-dx);dy=Math.min(dy,64-dy);if(dx*dx+dy*dy<R*R)lv[p]*=1+v*(rr()*.6+.4)}}};blot(20,9,-.10);blot(26,5,.09);blot(60,1.7,-.2);
  for(let i=0;i<9;i++){let X=rr()*64,Y=rr()*64,A=rr()*6;for(let t=0;t<14;t++){lv[(Y&63)*64+(X&63)]*=.62;A+=(rr()-.5)*1.1;X+=Math.cos(A)+64;Y+=Math.sin(A)+64}}
  for(let p=0;p<4096;p++){const v=Math.min(1,lv[p]*(.9+rr()*.18))*255;im.data.set([v,v*.99,v*.97,255],p*4)}x.putImageData(im,0,0);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestMipmapLinearFilter;stoneT.t=t}const t=stoneT.t;
  const m=new THREE.Mesh(g,opt.fast?new THREE.MeshLambertMaterial({map:t,vertexColors:true}):new THREE.MeshStandardMaterial({map:t,vertexColors:true,roughness:.92}));m.castShadow=m.receiveShadow=true;if(opt.fast)lean(g);scene.add(m);
  const I=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({roughness:1}),cubes.length),o=new THREE.Object3D();cubes.forEach((k,i)=>{o.position.set(k[0],k[1],k[2]);o.rotation.set(0,(i%5)*.3,(i%3)*.15);o.scale.set(k[3],k[5],k[3]);o.updateMatrix();I.setMatrixAt(i,o.matrix);I.setColorAt(i,q.set(k[4]))});I.receiveShadow=true;I.frustumCulled=false;I.userData.own=1;scene.add(I);return m}
 const take=()=>{const r={pos:new Float32Array(pos),nor:new Float32Array(nor),uv:new Float32Array(uv),col:new Float32Array(col)};for(const a of[pos,nor,uv,col])a.length=0;return r};
 return{take,block,wall,pillar,moss,vine,cube,build,arch,frame,GREEN}}
export function ironGate(w,h){const g=[],bar=(x,y,W,H,D)=>{const b=new THREE.BoxGeometry(W,H,D);b.translate(x,y,0);g.push(b)};for(let i=0;i<6;i++){const x=-w/2+w*(i+.5)/6;bar(x,h/2+.1,.11,h,.11);const s=new THREE.ConeGeometry(.09,.3,4);s.rotateX(Math.PI);s.translate(x,.0,0);g.push(s)}for(let y=.55;y<h;y+=.72)bar(0,y,w,.12,.15);return mergeGeometries(g.map(x=>x.toNonIndexed()))}
export function chain(n){const g=[];for(let i=0;i<n;i++){const t=new THREE.TorusGeometry(.09,.026,4,8);t.scale(.75,1.25,1);if(i%2)t.rotateY(Math.PI/2);t.translate(0,-i*.17,0);g.push(t)}return mergeGeometries(g)}
