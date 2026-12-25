// Dungeon rooms, built from a kit that is made ONCE while loading. Entering a room only switches pieces on and
// refreshes the light on the floor, so there is nothing to wait for at a door.
import * as THREE from 'three';
import {ironGate,chain} from './stone.js?v=6';
export const U=.11,TS=16,RW=19,RH=13,T=U*TS,W2=(RW/2-1)*T,H2=(RH/2-1)*T,DW=T*1.5;
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ZONE=[{x:'bones',m:['#33431c','#7c9340']},{x:'puddle',m:['#2c4a1c','#7fae3c'],pc:'#26401c'},{x:'bones',n:3,m:['#6a5a3c','#d2c096']},{x:'lava',m:['#3a1c14','#8a3a1c']},{x:'ice',m:['#7fb4cc','#f2fbff']},{x:'puddle',m:['#1c4a3c','#5fb890'],pc:'#17484c'},{x:'shroom',m:['#4c2a50','#a0608f']},{x:'void',m:['#241848','#7f5cd0']},{x:'gear',m:['#4a3a18','#b88c3c']},{x:'altar',m:['#34101a','#8c2832']},
 // past floor 50: nv = no vines, dk = darker stone
 {x:'tomb',m:['#a07c44','#f0d490'],nv:1},{x:'storm',m:['#2a5a9a','#8fe0ff'],nv:1},{x:'stars',m:['#5c4618','#d0a848'],nv:1,dk:.55}];
export const zoneOf=f=>Math.floor((Math.max(1,f)-1)/5)%10;
const lift=(hex,m,q)=>{const c=new THREE.Color(hex),k=m/Math.max(c.r,c.g,c.b),y=(c.r+c.g+c.b)/3*k;return new THREE.Vector3(y+(c.r*k-y)*q,y+(c.g*k-y)*q,y+(c.b*k-y)*q)};
// 16x16 pixel block textures, drawn here in code. Red = brightness, green = where moss (or frost, embers...) grows.
function atlas(){const W=128,H=64,d=new Uint8Array(W*H*4);let s=1337;const r=()=>(s=s*16807%2147483647)/2147483647,put=(t,x,y,v,g=0,a=1)=>{const i=((63-((t>>3)*16+y))*W+(t%8)*16+x)*4;d[i]=clamp(v,0,1)*255;d[i+1]=g*255;d[i+2]=0;d[i+3]=a*255};
 const tile=(t,f)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const q=f(x,y);put(t,x,y,q[0],q[1]||0,q[2]??1)}},grain=()=>(Math.floor(r()*4)-1.5)*.028;
 // stones of a cobble block: fixed shapes, light on top edge, dark underneath
 const map=['AAAABBBBBCCCCDDD','AAAABBBBBCCCCDDD','AAAABBBBBCCCCDDD','AAAEEBBBFFCCGGDD','EEEEEEFFFFFGGGGG','EEEEEEFFFFFGGGGG','EEEEEEFFFFFGGGGG','HEEEIIIFFJJJGGGH','HHHIIIIIJJJJJHHH','HHHIIIIIJJJJJHHH','HHHIIIIIJJJJJKHH','LLLLIIIMMJJKKKKK','LLLLLMMMMMMKKKKK','LLLLLMMMMMMKKKKK','LLLAAMMMBBMKKKDD','AAAABBBBBCCCCDDD'],tone={};for(const c of'ABCDEFGHIJKLM')tone[c]=.70+r()*.22;
 const cob=(x,y)=>{const c=map[y][x],R=map[y][(x+1)%16],Dn=map[(y+1)%16][x],Up=map[(y+15)%16][x];if(R!==c||Dn!==c)return .40+grain();return tone[c]+(Up!==c?.11:0)+grain()};
 tile(0,(x,y)=>[cob(x,y)]);const blot=(x,y,k)=>Math.sin(x*.9+k)+Math.cos(y*1.1+k*2)+Math.sin((x+y)*.6+k*3);
 tile(1,(x,y)=>blot(x,y,1.3)>.85+r()*.6?[.35+r()*.6,1]:[cob(x,y)]);
 const brick=(x,y,off=0)=>{const row=y>>3,yy=y&7,xx=(x+(row?4:0)+off)%16,e=yy===7||xx===7||xx===15;if(e)return .42+grain();return .80+(yy===0?.13:0)+((xx&7)===0?.05:0)-(yy===6?.10:0)+((row*2+(xx>>3))%3)*.025+grain()};
 tile(2,(x,y)=>[brick(x,y)]);const crack=new Set(['3,1','4,2','4,3','5,4','6,4','6,5','11,8','10,9','10,10','11,11','12,12','12,13','9,3','10,2']);tile(3,(x,y)=>[crack.has(x+','+y)?.44:crack.has((x-1)+','+(y-1))?.93:brick(x,y)]);
 tile(4,(x,y)=>(y>9+Math.sin(x*1.1)*2.4+r()*1.5||blot(x,y,4.2)>1.5)?[.3+r()*.65,1]:[brick(x,y)]);
 tile(5,(x,y)=>{const a=Math.min(x,y,15-x,15-y);if(a===0)return[.50+grain()];if(a===1)return[.95+grain()];if(a===2)return[.80+grain()];if(a===3)return[.52+grain()];const q=Math.abs(x-7.5)+Math.abs(y-7.5);return[q<1.5||q>3&&q<4.6?.55:.88+grain()]});
 tile(6,(x,y)=>{const a=x===15||y===15?-.22:x===0||y===0?.08:0;return[.80+a+grain()*1.3+(blot(x,y,2.2)>1.4?-.07:0)]});tile(7,(x,y)=>[[.60,.72,.84,.52][Math.floor(r()*4)]]);
 tile(8,(x,y)=>{const a=Math.min(x,y,15-x,15-y);return[a===0?.62+grain():.90+grain()+(a===1?.05:0)]});
 const tl=(x,y)=>{const xx=x&7,yy=y&7;if(xx===7||yy===7)return .50+grain();return .84+((x>>3)+(y>>3)&1)*.055+(yy===0||xx===0?.07:0)+grain()};tile(9,(x,y)=>[tl(x,y)]);tile(10,(x,y)=>[crack.has(x+','+y)||crack.has(y+','+(15-x))?.50:tl(x,y)-.04]);tile(11,(x,y)=>((x&7)===7||(y&7)===7)&&r()<.85||blot(x,y,.4)>1.45?[.3+r()*.6,1]:[tl(x,y)]);
 tile(12,(x,y)=>{const k=[1,4,7,10,13].findIndex(c=>Math.abs(x-c-Math.round(Math.sin(y*.7+c)))<=((y*3+c)%5<2?1:0)),len=[14,9,16,11,13];return k>=0&&y<len[k]&&r()<.92?[.3+r()*.7,1]:[0,0,0]});
 tile(13,(x,y)=>{const h=15-y,o=Math.abs(x-7.5);return(o<1&&h<9)||(Math.abs(x-4-h*.0)<1&&h<6&&h>1)||(Math.abs(x-11)<1&&h<7&&h>1)||(h===1&&o<4)?[.35+h*.06+r()*.15,1]:[0,0,0]});
 tile(14,(x,y)=>{const h=15-y,a=[[2,-.9,9],[5,-.4,12],[8,.1,14],[10,.5,11],[13,.9,8]];return a.some(([b,m,t])=>h<t&&Math.abs(x-(7.5+(b-7.5)*.5+m*h*.55))<.8)?[.3+h*.05+r()*.2,1]:[0,0,0]});tile(15,(x,y)=>[(y%4===3?.30:.44)+grain()]);
 for(let t=16;t<32;t++)tile(t,()=>[.5]);
 // open floor: 16 soft ground, 17 soft ground with stones, 18 raw rock, 19 (top of rock, drawn as 16 or 17)
 const dot=()=>.42+Math.floor(r()*4)*.12;tile(16,(x,y)=>[dot(),1]);tile(17,(x,y)=>{const q=blot(x,y,2.9);return q>.95?[.80+grain(),0]:q>.7?[.55+grain(),0]:[dot(),1]});tile(18,(x,y)=>{const q=(y+Math.round(Math.sin(x*.8)*1.3+Math.sin(x*.33+1)*1.2)+16)%16,s=q%5;return[(s===0?.46:s===1?.86:.70)+((x*7+q*3)%11<1?-.16:0)+grain()*1.4]});
 const t=new THREE.DataTexture(d,W,H,THREE.RGBAFormat);t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;return t}
export function makeRooms({world,dung,flameG,glowT,clips,loadHero,cloneSkin,low}){
 const uni={uTime:{value:0},uAmb:{value:new THREE.Color('#5a5f80')},uSun:{value:new THREE.Color('#6f6c86')},uTorch:{value:new THREE.Color('#ffa050')},uTone:{value:new THREE.Vector3(.6,.6,.6)},uM1:{value:new THREE.Color()},uM2:{value:new THREE.Color()},uHero:{value:new THREE.Vector4(0,2,0,8)},uHeroC:{value:new THREE.Color('#ffc890')},uL:{value:[0,1,2,3].map(()=>new THREE.Vector4(0,-50,0,1))},uLC:{value:[0,1,2,3].map(()=>new THREE.Color(0,0,0))},uFog:{value:new THREE.Vector2(40,80)},uFogC:{value:new THREE.Color('#0a0709')}};
 // one small shader for everything that stands still. Torch light is baked per corner (aL); the hero and a few spells light it live.
 const VS=`attribute vec3 aC;attribute float aL;varying vec3 vC;varying float vL;varying vec2 vU;varying vec3 vN;varying vec3 vP;
void main(){vec4 p=vec4(position,1.);vec3 n=normal;
#ifdef USE_INSTANCING
 p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
#endif
 p=modelMatrix*p;vP=p.xyz;vN=normalize(mat3(modelMatrix)*n);vC=aC;
#ifdef USE_INSTANCING_COLOR
 vC=instanceColor;
#endif
 vL=aL;vU=uv;gl_Position=projectionMatrix*viewMatrix*p;}`;
 const FS=`uniform sampler2D map;uniform float uTime;uniform vec3 uAmb,uSun,uTorch,uTone,uM1,uM2,uHeroC,uFogC;uniform vec4 uHero;uniform vec4 uL[4];uniform vec3 uLC[4];uniform vec2 uFog;varying vec3 vC;varying float vL;varying vec2 vU;varying vec3 vN;varying vec3 vP;
vec3 lamp(vec4 l,vec3 c,vec3 n){vec3 d=l.xyz-vP;float q=dot(d,d),a=clamp(1.-q/(l.w*l.w),0.,1.);return c*a*a*(.35+.65*max(0.,dot(n,d)*inversesqrt(q+.01)));}
void main(){vec3 n=normalize(vN),b;
#ifdef TRUE_COL
 b=vC;
#else
 vec4 t=texture2D(map,vU);if(t.a<.5)discard;b=mix(uTone*(.93+.14*vC.g),mix(uM1,uM2,t.r),t.g)*(t.g>.5?.55+.6*t.r:t.r)*vC.r;
#endif
#ifdef CUT
 {vec3 ca=uHero.xyz-vec3(0.,1.5,0.)-cameraPosition,cb=vP-cameraPosition;float ck=dot(cb,ca)/dot(ca,ca);if(ck<.965&&vP.y>.3){float cr=length(cb-ca*ck);if(cr<1.35||cr<2.3&&mod(floor(gl_FragCoord.x*.5)+floor(gl_FragCoord.y*.5),2.)<1.)discard;}}
#endif
 float fl=.94+.06*sin(uTime*9.+vP.x*1.7)*sin(uTime*5.3+vP.z*1.3);
 vec3 L=uAmb*(.62+.38*n.y)+uSun*max(0.,dot(n,vec3(-.32,.82,.47)))+uTorch*vL*fl*1.25+lamp(uHero,uHeroC,n);
 for(int i=0;i<4;i++)L+=lamp(uL[i],uLC[i],n);
 vec3 c=b*L;float fd=length(vP-cameraPosition);c=mix(c,uFogC,smoothstep(uFog.x,uFog.y,fd));gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
 const mat=(map,o={})=>new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{...uni,map:{value:map}},vertexShader:VS,fragmentShader:FS,...o}),atlasT=atlas(),stoneM=mat(atlasT),propM=mat(null,{defines:{TRUE_COL:1}});

 const hold=new THREE.Group();hold.matrixAutoUpdate=false;world.add(hold);const fix=o=>{o.matrixAutoUpdate=false;o.updateMatrix();return o};
 const rng=s=>()=>(s=s*16807%2147483647)/2147483647;
 // torches: four on the back wall, four on each side, a brazier in each front corner
 const SZ=[-7.0,-3.52,3.52,7.0],NX=[-W2*.84,-W2*.40,W2*.40,W2*.84],fixedT=[...NX.map(x=>({x,y:2.15,z:-H2+.42,s:1})),...[-1,1].flatMap(s=>SZ.map(z=>({x:s*(W2-.42),y:2.15,z,s:1}))),...[-1,1].map(s=>({x:s*(W2-.88),y:1.15,z:H2-.88,s:1.4}))];
 const bright=(ts,x,y,z,nx,ny,nz)=>{let l=0;for(const t of ts){const dx=t.x-x,dy=t.y+.3-y,dz=t.z-z,q=dx*dx+dy*dy+dz*dz;if(q>72)continue;const d=Math.sqrt(q)+.01,nl=(nx*dx+ny*dy+nz*dz)/d,f=1-q/72;l+=(t.k||1)*(.34+.66*Math.max(0,nl))*f*f*1.35/(1+q*.15)}return l>1.9?1.9:l};
 // ---- block world: one mesh, refilled on entry. 16x16 pixel faces, corner shading and torch light stored per corner
 const QM=6400,vb={position:new Float32Array(QM*12),normal:new Float32Array(QM*12),uv:new Float32Array(QM*8),aC:new Float32Array(QM*12),aL:new Float32Array(QM*4)},vg=new THREE.BufferGeometry(),ix=new Uint16Array(QM*6);for(let i=0;i<QM;i++)ix.set([i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3],i*6);
 for(const k in vb)vg.setAttribute(k,new THREE.BufferAttribute(vb[k],k==='uv'?2:k==='aL'?1:3).setUsage(THREE.DynamicDrawUsage));vg.setIndex(new THREE.BufferAttribute(ix,1));const vox=fix(new THREE.Mesh(vg,stoneM));vox.frustumCulled=false;hold.add(vox);
 let qn=0,TL=[];const AT=8,AV=4,e0=.0008; // atlas: 8 x 4 tiles
 function quad(p,n,tile,uvs,sh,va){if(qn>=QM)return;const o=qn*4,tx=tile%AT,ty=tile>>3,flip=sh[0]+sh[2]<sh[1]+sh[3];for(let j=0;j<4;j++){const i=flip?(j+1)%4:j,a=o+j,P=p[i];vb.position[a*3]=P[0];vb.position[a*3+1]=P[1];vb.position[a*3+2]=P[2];vb.normal[a*3]=n[0];vb.normal[a*3+1]=n[1];vb.normal[a*3+2]=n[2];vb.uv[a*2]=(tx+e0+uvs[i][0]*(1-2*e0))/AT;vb.uv[a*2+1]=1-(ty+1-e0-uvs[i][1]*(1-2*e0))/AV;vb.aC[a*3]=sh[i];vb.aC[a*3+1]=va;vb.aC[a*3+2]=0;vb.aL[a]=bright(TL,P[0]+n[0]*.1,P[1]+n[1]*.1,P[2]+n[2]*.1,n[0],n[1],n[2])*(.45+.55*Math.min(1,sh[i]))}qn++}
 const FACE=[{n:[0,1,0],k:1,c:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]},{n:[0,0,1],k:.86,c:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{n:[1,0,0],k:.70,c:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]},{n:[-1,0,0],k:.70,c:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]}],UVQ=[[0,0],[1,0],[1,1],[0,1]];
 // free-standing box (slabs, columns, trims); texture keeps the same pixel size as the blocks
 function box(x,y,z,w,h,d,tile,va=.5,k0=1){const x0=x-w/2,y0=y,z0=z-d/2;for(const f of FACE){const[a,b]=f.n[1]?[w,d]:f.n[2]?[w,h]:[d,h],u=Math.min(1,a/T),v=Math.min(1,b/T);quad(f.c.map(c=>[x0+c[0]*w,y0+c[1]*h,z0+c[2]*d]),f.n,tile,[[0,0],[u,0],[u,v],[0,v]],f.c.map(c=>f.k*k0*(f.n[1]?1:.80+.20*c[1])),va)}}
 const plane=(p,n,tile,sh=1,va=.5)=>quad(p,n,tile,UVQ,[sh,sh,sh,sh],va);
 // tiles: 0 cobble 1 mossy cobble 2 bricks 3 cracked bricks 4 mossy bricks 5 carved 6 smooth 7 gravel 8 slab top 9 tile floor 10 worn tile 11 mossy tile 12 vine 13 sprout 14 fern 15 beam
 const GX=25+6,GZ=15+6,GY=7,grid=new Uint8Array(GX*GY*GZ),gi=(x,y,z)=>(z+3)*GX*GY+(y+1)*GX+(x+3),solid=(x,y,z)=>y<-1?1:y>=GY-1||x<-3||z<-3||x>=GX-3||z>=GZ-3?0:grid[gi(x,y,z)]?1:0,setB=(x,y,z,t)=>{if(x>=-3&&z>=-3&&x<GX-3&&z<GZ-3&&y>=-1&&y<GY-1)grid[gi(x,y,z)]=t+1};
 function mesh(rr){for(let z=-3;z<GZ-3;z++)for(let y=-1;y<GY-1;y++)for(let x=-3;x<GX-3;x++){const t=grid[gi(x,y,z)];if(!t)continue;const wx=(x-9.5)*T,wy=y*T,wz=(z-6.5)*T,va=rr();for(const f of FACE){const[nx,ny,nz]=f.n;if(solid(x+nx,y+ny,z+nz))continue;if(z<=-3&&nz>0===false&&!ny)continue;const sh=f.c.map(c=>{const dx=c[0]*2-1,dy=c[1]*2-1,dz=c[2]*2-1;let a,b,d;if(ny){a=solid(x+dx,y+1,z);b=solid(x,y+1,z+dz);d=solid(x+dx,y+1,z+dz)}else if(nz){a=solid(x+dx,y,z+1);b=solid(x,y+dy,z+1);d=solid(x+dx,y+dy,z+1)}else{a=solid(x+nx,y+dy,z);b=solid(x+nx,y,z+dz);d=solid(x+nx,y+dy,z+dz)}return f.k*[.46,.66,.84,1][a&&b?0:3-a-b-d]});
    quad(f.c.map(c=>[wx+c[0]*T,wy+c[1]*T,wz+c[2]*T]),f.n,t-1,UVQ,sh,va)}}}
 // ---- small props, shared between rooms
 const G1={cone:new THREE.ConeGeometry(.6,1,4),ball:new THREE.BoxGeometry(.86,.86,.86),cyl:new THREE.BoxGeometry(.9,1,.9),box:new THREE.BoxGeometry(1,1,1),tor:new THREE.TorusGeometry(.5,.13,5,12)};G1.cone.translate(0,.5,0);
 const glowM=new THREE.MeshBasicMaterial({toneMapped:false}),PR={},o3=new THREE.Object3D(),cT=new THREE.Color();for(const k in G1)for(const g of['','!']){const ge=g?G1[k]:G1[k].clone();if(!g){const n=ge.attributes.position.count;ge.setAttribute('aC',new THREE.BufferAttribute(new Float32Array(n*3).fill(1),3));ge.setAttribute('aL',new THREE.BufferAttribute(new Float32Array(n).fill(.45),1))}const m=new THREE.InstancedMesh(ge,g?glowM:propM,260);m.setColorAt(0,cT);m.count=0;m.frustumCulled=false;m.matrixAutoUpdate=false;hold.add(m);PR[k+g]=m}
 const add=(t,x,y,z,sx,sy,sz,c,o={})=>{const m=PR[t+(o.glow?'!':'')];if(m.count>=260)return;o3.position.set(x,y,z);o3.rotation.set(o.rx||0,o.ry||0,o.rz||0);o3.scale.set(sx,sy,sz);o3.updateMatrix();m.setMatrixAt(m.count,o3.matrix);m.setColorAt(m.count++,cT.set(c))};
 // ---- gates, chains, torch holders, spikes, statues
 const ironM=new THREE.MeshLambertMaterial({color:'#5c534c'}),gN=ironGate(DW*2,3.3),gS=ironGate(DW*2,.9),gates={};for(const[k,x,z,r]of[['n',0,-H2-.3,0],['w',-W2-.3,0,Math.PI/2],['e',W2+.3,0,-Math.PI/2],['s',0,H2+.55,Math.PI]]){const m=new THREE.Mesh(k==='s'?gS:gN,ironM);m.position.set(x,-3.6,z);m.rotation.y=r;hold.add(m);gates[k]=m}
 const chains=[];let holes=null;{const c=chain(14);for(const x of[-W2*.50,W2*.51]){const m=new THREE.Mesh(c,ironM);m.position.set(x,3.5,-H2+.12);chains.push(m);hold.add(fix(m))}}
 {const src=dung.torch_mounted,m=new THREE.InstancedMesh(src.geometry,new THREE.MeshLambertMaterial({map:src.material.map}),12);fixedT.slice(0,12).forEach((t,i)=>{const r=i<4?0:i<8?Math.PI/2:-Math.PI/2;o3.position.set(t.x-Math.sin(r)*.42,1.3,t.z-Math.cos(r)*.42);o3.rotation.set(0,r,0);o3.scale.setScalar(1);o3.updateMatrix();m.setMatrixAt(i,o3.matrix)});m.frustumCulled=false;hold.add(fix(m));
  // each room hangs its holders where its own torches are; where the back wall is broken open, two holders and the chains go
  holes=(list,on)=>{list.slice(0,12).forEach((t,i)=>{const r=i<4?0:i<8?Math.PI/2:-Math.PI/2;o3.position.set(t.x-Math.sin(r)*.42,1.3,t.z-Math.cos(r)*.42);o3.rotation.set(0,r,0);o3.scale.setScalar(on&&(i===1||i===2)?0:1);o3.updateMatrix();m.setMatrixAt(i,o3.matrix)});m.instanceMatrix.needsUpdate=true;for(const c of chains)c.visible=!on}}
 const plate=new THREE.InstancedMesh(G1.box,new THREE.MeshLambertMaterial({color:'#77727e'}),8),spk=new THREE.InstancedMesh(G1.cone,new THREE.MeshLambertMaterial({color:'#d8e4f4'}),40);plate.frustumCulled=spk.frustumCulled=false;hold.add(plate,spk);
 const statues=[];(async()=>{const SM=new THREE.MeshLambertMaterial({color:'#8f8a84',flatShading:true});for(const[id,s,c]of[['paladin',-1,'Blocking'],['berserker',1,'2H_Melee_Idle']])try{const r=cloneSkin(await loadHero(id)),mx=new THREE.AnimationMixer(r);mx.clipAction(clips[c]).play();mx.setTime(.4);r.traverse(o=>{if(o.isMesh)o.material=SM});r.scale.setScalar(.95);r.position.set(s*W2*.20-s*0+s*2.4,.0,-H2+1.0);r.updateMatrixWorld(true);r.traverse(o=>{o.matrixAutoUpdate=false});r.visible=false;hold.add(r);statues.push(r)}catch(e){}})();
 // ---- flames flicker on the graphics chip; nothing is sent to it each frame
 const MF=44,FV=`uniform float uTime;varying vec2 vU;void main(){vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[1].xyz),t=uTime+o.x*3.1+o.z*1.7,a=1.+sin(t*13.)*.13+sin(t*23.+2.)*.08;vU=uv;`;
 // a flame is a tall block and a smaller one that hops beside it, yellow at the base and orange at the tip
 const flameM=side=>new THREE.ShaderMaterial({uniforms:{uTime:uni.uTime,uK:{value:side?1:0}},vertexShader:'uniform float uK;varying float vH;'+FV+`vec3 p=position;vH=clamp(p.y/.42,0.,1.);if(uK>.5){p*=.52;p.x+=.13*sin(t*3.);p.z+=.12*cos(t*2.3);p.y+=.12+.22*fract(t*1.3);vH=.55+.45*fract(t*1.3);}else{p.xz*=1.-.45*vH*vH;p.y*=a*1.15;p.x+=sin(t*7.)*.08*vH;}gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(o.xyz+p*s,1.);}`,fragmentShader:'varying float vH;void main(){gl_FragColor=vec4(mix(vec3(1.,.90,.48),vec3(1.,.34,.05),smoothstep(.15,1.,vH)),1.);\n#include <colorspace_fragment>\n}'});
 const haloM=(k,op,flat)=>new THREE.ShaderMaterial({transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,uniforms:{uTime:uni.uTime,uC:uni.uTorch,map:{value:glowT}},vertexShader:FV+`vec4 v=viewMatrix*modelMatrix*vec4(o.xyz+vec3(0.,.25,0.),1.);v.xy+=position.xy*${k.toFixed(1)}*pow(s,.4)*(.92+a*.1);gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform vec3 uC;uniform sampler2D map;varying vec2 vU;void main(){float a=texture2D(map,vU).a;gl_FragColor=vec4(uC*a*${op.toFixed(2)},a);\n#include <colorspace_fragment>\n}`});
 const F1=new THREE.InstancedMesh(flameG,flameM(),MF),F2=new THREE.InstancedMesh(flameG,flameM(1),MF),F3=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),haloM(2.3,.42),MF);for(const m of[F1,F2,F3]){m.frustumCulled=false;m.matrixAutoUpdate=false;hold.add(m)}
 const add0=add;function scatter(rr,Z,free,acc,spotAt,add=add0){const spot=spotAt||(()=>{for(let i=0;i<40;i++){const e=rr(),x=e<.65?(rr()<.5?-1:1)*(W2-.4-rr()*rr()*3.4):(rr()*2-1)*W2,z=(rr()*2-1)*(H2-.3);if(free(x,z))return[x,z]}return[-W2+.6,-H2+.6]}),kind=Z.x;
  if(kind==='bones')for(let i=0;i<7*(Z.n||1);i++){const[x,z]=spot();add('ball',x,.13,z,.30,.27,.32,'#e8dcc0');for(const s of[-1,1])add('ball',x+s*.06,.15,z+.14,.07,.08,.05,'#1a1410');for(let k=0;k<3;k++)add('cyl',x+rr()-.5,.06,z+rr()-.5,.07,.42,.07,'#d8c8a4',{rx:1.57,rz:rr()*3})}
  if(kind==='ice'){for(let i=0;i<10;i++){const[x,z]=spot();for(let k=0;k<4;k++)add('cone',x+(rr()-.5)*.6,0,z+(rr()-.5)*.5,.26,.4+rr()*1.0,.26,k%2?'#c8f4ff':'#7ad4f4',{rx:(rr()-.5)*.6,rz:(rr()-.5)*.6})}}
  if(kind==='shroom')for(let i=0;i<15;i++){const[x,z]=spot(),s=.5+rr()*.9,c=['#ff8ad0','#5fe0f4','#ffa050'][i%3];add('cyl',x,s*.28,z,s*.22,s*.56,s*.22,'#f0dcc4');add('ball',x,s*.6,z,s*.95,s*.5,s*.95,c,i%3===1?{glow:1}:{});for(const k of[0,2,4])add('ball',x+Math.sin(k)*s*.28,s*.76,z+Math.cos(k)*s*.28,s*.16,s*.1,s*.16,'#fff8f0')}
  if(kind==='void')for(let i=0;i<14;i++){const[x,z]=spot(),h=.5+rr()*1.3;add('cone',x,0,z,.3,h,.3,'#4a3a90',{rz:(rr()-.5)*.5});add('cone',x+.2,0,z+.1,.16,h*.6,.16,'#c08aff',{glow:1,rz:-.3});if(i%2)add('box',x+.3,1.2+rr(),z,.12,.12,.12,'#d8b0ff',{glow:1,rx:rr()*3,ry:rr()*3})}
  if(kind==='gear')for(let i=0;i<11;i++){const[x,z]=spot(),s=.8+rr()*1.1,c=i%2?'#c89a48':'#8a6a34';add('tor',x,.08,z,s,s,s*.7,c,{rx:1.57});for(let k=0;k<8;k++)add('box',x+Math.sin(k*.785)*s*.62,.08,z+Math.cos(k*.785)*s*.62,s*.17,.13,s*.17,c,{ry:k*.785})}
  // tomb: drifts of sand, painted jars and broken obelisks
  if(kind==='tomb'){for(let i=0;i<9;i++){const[x,z]=spot();for(let k=0;k<4;k++)add('box',x+(rr()-.5)*.9,.04+k*.012,z+(rr()-.5)*.6,.9-k*.15,.08,.6-k*.08,k%2?'#d8b470':'#c29c58',{ry:rr()*.5})}
   for(let i=0;i<5;i++){const[x,z]=spot();add('cyl',x,.3,z,.42,.6,.42,'#b86a3a');add('cyl',x,.42,z,.45,.1,.45,'#30b0a0');add('box',x,.7,z,.28,.2,.28,'#e8c070');add('box',x,.85,z,.16,.12,.16,'#2a2014')}
   for(let i=0;i<4;i++){const[x,z]=spot(),h=.7+rr()*1.0,t=(rr()-.5)*.2;add('box',x,h/2,z,.38,h,.38,'#c8a064',{rz:t});add('box',x-Math.sin(t)*h/2,h*.82,z+.2,.14,.14,.03,'#30b0a0',{rz:t});add('box',x+.45,.1,z+.2,.35,.18,.3,'#b89058',{ry:rr()*3})}}
  // storm spire: copper rods with live tips, rubble and low cloud
  if(kind==='storm'){for(let i=0;i<7;i++){const[x,z]=spot(),h=.8+rr()*.8;add('box',x,.1,z,.45,.2,.45,'#6a7694');add('box',x,h/2+.1,z,.1,h,.1,'#c88a50');for(let k=1;k<4;k++)add('box',x,h*k/4,z,.26-k*.03,.06,.26-k*.03,'#e0a860');add('ball',x,h+.2,z,.2,.2,.2,'#8ff0ff',{glow:1})}
   for(let i=0;i<10;i++){const[x,z]=spot(),q=.18+rr()*.26;add('box',x,q/2,z,q*1.4,q,q,'#7a88a8',{ry:rr()*3});for(let k=0;k<3;k++)add('box',x+.5+k*.2,.1,z+(rr()-.5)*.4,.36,.14,.3,'#aab4d0')}}
  // observatory: armillary rings, star crystals and fallen rock
  if(kind==='stars'){for(let i=0;i<4;i++){const[x,z]=spot();add('box',x,.1,z,.6,.2,.6,'#2a2c3c');add('box',x,.45,z,.14,.5,.14,'#c89a48');add('tor',x,1.0,z,.8,.8,.5,'#e8b84a',{ry:rr()*3});add('tor',x,1.0,z,.62,.62,.5,'#c89a48',{rx:1.2,ry:rr()*3});add('ball',x,1.0,z,.2,.2,.2,'#fff0b0',{glow:1})}
   for(let i=0;i<12;i++){const[x,z]=spot(),h=.15+rr()*.3;add('box',x,h,z,.17,.17,.17,i%3?'#ffe080':'#b8a8ff',{glow:1,rx:.785,rz:.785});if(i%2)add('box',x+.35,.12,z+.15,.34,.24,.3,'#3a3450',{ry:rr()*3})}}
  if(kind==='altar')for(let i=0;i<12;i++){const[x,z]=spot();for(let k=0;k<3;k++){const h=.2+rr()*.35,a=x+(rr()-.5)*.5,b=z+(rr()-.5)*.5;add('cyl',a,h/2,b,.13,h,.13,'#e8dcc8');add('ball',a,h+.09,b,.08,.17,.08,'#ffb040',{glow:1})}}
 }
 // ---- floor tiles that do something: sunken pools and the tiles bosses change, all drawn as one batch.
 // aE says which sides touch a different tile, aK is the kind (see PC in index.html; 14 = warning flash).
 const LQ=[['#000','#000','#000','#000'],['#1d3010','#33561a','#5a8a22','#a4d844'],['#3a120a','#b8340c','#ff7a1a','#ffd45a'],['#7fb2d0','#9ccbe2','#bfe4f4','#ffffff'],['#0f3f4e','#1a6273','#2c8a98','#9fe6e0'],['#5a1c06','#d8480c','#ff9a22','#fff0a0'],['#1c1a1e','#2c282c','#3c383c','#54504e'],['#3c3a44','#5c5866','#b4aec0','#ffffff'],['#2a231a','#4a3c2a','#a8946e','#fff4dc'],['#05030c','#120a26','#2c1a5c','#b07aff'],['#4a1e10','#9a3414','#ff6a1e','#ffcc80'],['#2a060c','#5c0e18','#9a1c28','#ff6a5a'],['#5a4020','#8a6830','#c89c50','#f0d088'],['#1a4a8a','#3a90d8','#a0e8ff','#ffffff'],['#ff2a1a','#ff2a1a','#ff4a3a','#ffd040']],MAXP=900,pg=new THREE.PlaneGeometry(T,T);pg.rotateX(-Math.PI/2);
 const pe=new THREE.InstancedBufferAttribute(new Float32Array(MAXP*4),4),pk=new THREE.InstancedBufferAttribute(new Float32Array(MAXP),1);pg.setAttribute('aE',pe);pg.setAttribute('aK',pk);const pu={uTime:uni.uTime,uHero:uni.uHero,uHeroC:uni.uHeroC,uC:{value:LQ.flat().map(c=>{cT.set(c);return new THREE.Vector3(cT.r,cT.g,cT.b)})}};
 const poolM=new THREE.InstancedMesh(pg,new THREE.ShaderMaterial({transparent:true,uniforms:pu,vertexShader:`attribute vec4 aE;attribute float aK;uniform vec3 uC[60];varying vec4 vE;varying vec3 vP;varying vec2 vQ;varying vec3 a0,a1,a2,a3;varying float vK;void main(){vE=aE;vK=aK;vQ=uv;int k=int(aK+.5)*4;a0=uC[k];a1=uC[k+1];a2=uC[k+2];a3=uC[k+3];vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
  fragmentShader:`uniform float uTime;uniform vec4 uHero;uniform vec3 uHeroC;varying vec4 vE;varying vec3 vP;varying vec2 vQ;varying vec3 a0,a1,a2,a3;varying float vK;
float h(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.55);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float st(float v,float a,float b,float c){return v<a?0.:v<b?1.:v<c?2.:3.;}
void main(){vec2 px=floor(vP.xz*${(16/T).toFixed(4)}+.01),q=floor(vQ*16.);float t=floor(uTime*8.)/8.,v,K=floor(vK+.5),al=1.;bool lit=false;
 float e=max(max(step(q.x,1.)*vE.x,step(14.,q.x)*vE.y),max(step(14.,q.y)*vE.z,step(q.y,1.)*vE.w));
 if(K==4.)v=st(n(px*vec2(.13,.24)+vec2(t*.35,t*.12))*.62+n(px*vec2(.3,.5)-vec2(t*.5,0.))*.38,.30,.50,.66);
 else if(K==2.){v=st(n(px*.2+vec2(t*.16,-t*.1))*.65+n(px*.42-vec2(t*.2,t*.13))*.35,.40,.52,.66);lit=true;}
 else if(K==5.){v=st(n(px*vec2(.25,.2)+vec2(0.,t*1.6))*.7+n(px*.5+vec2(t,t*2.))*.3,.28,.46,.64);lit=true;}
 else if(K==3.){v=n(px*.16)*.7+h(px)*.12;v=v<.30?0.:v<.55?1.:2.;if(mod(px.x+px.y*2.+floor(n(px*.08)*9.),23.)<1.5)v=3.;}
 else if(K==6.)v=st(n(px*.3)*.6+h(floor(px*.5))*.4,.35,.6,.8);
 else if(K==7.){vec2 c=q-7.5;float a=abs(abs(c.x)-abs(c.y)),r=max(abs(c.x),abs(c.y));bool w=a<.6||min(abs(c.x),abs(c.y))<.6||mod(floor(r),4.)==2.;v=w?(h(px)<.5?3.:2.):0.;al=w?.95:.42;}
 else if(K==8.){vec2 c=mod(q,8.)-3.5;float r=abs(c.x)+abs(c.y);v=r<1.5?3.:r<3.2?2.:h(floor(px*.5))<.5?0.:1.;}
 else if(K==9.){v=n(px*.12+vec2(t*.1,-t*.2));v=v<.45?0.:v<.7?1.:2.;if(h(px+floor(t*2.))>.985)v=3.;lit=true;}
 else if(K==12.){float w=fract((px.y+2.5*sin(px.x*.35+t)+n(px*.2)*2.)/7.+t*.25);v=w<.18?3.:w<.3?0.:n(px*.18+vec2(0.,t*.4))<.45?1.:2.;}
 else if(K==13.){v=n(px*vec2(.35,.35)+vec2(t*5.,-t*4.));v=abs(v-.5)<.05?3.:v<.35?0.:v<.65?1.:2.;lit=true;}
 else if(K==10.){vec2 c=abs(q-7.5);v=max(c.x,c.y)>6.6?0.:mod(q.y,4.)<1.?1.:st(n(px*.25+t*.3),.0,.35,.7);lit=true;}
 else if(K==14.){float f=step(.5,fract(uTime*4.));vec2 c=abs(q-7.5);v=max(c.x,c.y)>6.?2.:0.;al=max(c.x,c.y)>6.?.95:.18+.32*f;if(vK>14.2){v=e>.5?2.:0.;al=e>.5?.95:.10+.13*f;}lit=true;}
 else v=st(n(px*.17+vec2(t*.12,t*.07))*.7+n(px*.4)*.3,.32,.52,.68);
 if(e>.5&&K!=7.&&K!=14.&&K!=12.&&K!=10.&&K!=8.)v=K==2.||K==5.?1.:K==3.||K==9.?3.:max(v,2.);
 vec3 c=v<.5?a0:v<1.5?a1:v<2.5?a2:a3;vec3 d=uHero.xyz-vP;float a=clamp(1.-dot(d,d)/(uHero.w*uHero.w),0.,1.);
 if(!lit)c*=.95+.35*a+uHeroC*a*a*.12;else c*=1.15;gl_FragColor=vec4(c,al);
 #include <colorspace_fragment>
}`}),MAXP);poolM.frustumCulled=false;poolM.count=0;poolM.renderOrder=-1;world.add(poolM);
 // pm: kind per floor tile, base: the room's own pools (those are sunken), warn: tiles about to change
 function tiles(pm,base,warn,flat,RW=19,RH=13){let c=0;const at=(x,y)=>x<0||y<0||x>=RW||y>=RH?0:pm[y*RW+x],put=(x,y,h,k,E)=>{if(c>=MAXP)return;o3.position.set((x-9)*T,h,(y-6)*T);o3.rotation.set(0,0,0);o3.scale.setScalar(1);o3.updateMatrix();poolM.setMatrixAt(c,o3.matrix);pe.setXYZW(c,...E);pk.setX(c++,k)};
  for(let y=1;y<RH-1;y++)for(let x=1;x<RW-1;x++){const k=at(x,y);if(k)put(x,y,base[y*RW+x]&&!flat?-.20:.022,k,[at(x-1,y)===k?0:1,at(x+1,y)===k?0:1,at(x,y-1)===k?0:1,at(x,y+1)===k?0:1])}
  {const big=warn&&warn.length>60?new Set(warn.map(w=>w.y*RW+w.x)):null,o=(x,y)=>big.has(y*RW+x)?0:1;// a whole field changes: draw its outline, not a grid
  for(const w of warn||[])big?put(w.x,w.y,.034,14.4,[o(w.x-1,w.y),o(w.x+1,w.y),o(w.x,w.y-1),o(w.x,w.y+1)]):put(w.x,w.y,.034,14,[0,0,0,0])}poolM.count=c;poolM.instanceMatrix.needsUpdate=pe.needsUpdate=pk.needsUpdate=true}
 let cur=null,gy=-3.6,sh=.1;
 function enter(room,f,b){cur=room;const RW=room.tw&&room.w||19,RH=room.tw&&room.h||13,mx=(RW-1)/2,my=(RH-1)/2,xc=(RW-19)*T/2,zc=(RH-13)*T/2,hw=W2+xc,hh=H2+zc,
  torches=RW===19&&RH===13?fixedT:fixedT.map((t,i)=>Object.assign({},t,i<4?{x:xc+t.x*hw/W2}:i<12?{x:xc+Math.sign(t.x)*(hw-.42),z:zc+t.z*hh/H2}:{x:xc+Math.sign(t.x)*(hw-.88),z:zc+hh-.88}));const z0=b.z??zoneOf(f),Z=ZONE[z0],D=room.doors,Tl=room.tiles,at=(x,y)=>x<0||y<0||x>=RW||y>=RH?1:Tl[y*RW+x],rr=rng((room.gx*73+room.gy*191+f*7919)%100000+7);for(let i=0;i<5;i++)rr();
  const wet=new Set((room.pools||[]).map(q=>q[0]+q[1]*32)),sunk=room.poolKind==='ice'?new Set():wet;poolM.count=0;for(const k of['n','w','e','s'])gates[k].visible=!!D[k];
  uni.uTone.value.copy(lift(b.wall,.62,.40)).multiplyScalar(Z.dk||1);uni.uM1.value.set(Z.m[0]);uni.uM2.value.set(Z.m[1]);uni.uTorch.value.set('rgb('+b.light+')').lerp(cT.set('#ffb060'),.45);
  for(const k in PR)PR[k].count=0;const extra=[];grid.fill(0);qn=0;const tw=!!room.tw,gap=x=>tw&&x>=mx-4&&x<=mx+4;if(holes)holes(torches,tw);if(tw)gates.n.visible=false;
  gates.n.position.x=gates.s.position.x=xc;gates.s.position.z=zc+hh+.55;gates.w.position.z=gates.e.position.z=zc;gates.e.position.x=xc+hw+.3;
  const n1=(x,z)=>{const v=Math.sin(x*12.9+z*78.2+room.gx*3.1+room.gy*5.7+f)*43758.5;return v-Math.floor(v)},soft=(x,z)=>Math.sin(x*.62+room.gx*2.1)*Math.cos(z*.71+room.gy*1.7+f);
  const lane=(x,z)=>(Math.abs(x-mx)<=1&&(z<my&&D.n||z>my&&D.s||Math.abs(z-my)<=1))||(Math.abs(z-my)<=1&&(x<mx&&D.w||x>mx&&D.e));
  if(tw)for(let x=mx-4;x<=mx+4;x++)for(let z=-2;z<=0;z++)setB(x,-1,z,n1(x,z)<.5?9:10);
  // floor: tidy tiles along the paths between doors, cobble elsewhere, moss in the damp corners
  for(let z=-3;z<GZ-3;z++)for(let x=-3;x<GX-3;x++){if(sunk.has(x+z*32))continue;const inn=x>0&&z>0&&x<RW-1&&z<RH-1,door=Math.abs(x-mx)<=1&&(z<=0&&D.n||z>=RH-1&&D.s)||Math.abs(z-my)<=1&&(x<=0&&D.w||x>=RW-1&&D.e);if(!inn&&!door)continue;const q=n1(x,z),w=soft(x,z);if(at(x,z)===3)continue;setB(x,-1,z,x===mx&&z===my?5:lane(x,z)?(w>.55?11:q<.22?10:9):w>.5?1:w<-.66?7:q<.10?6:q<.15?1:0)}
  // walls: stepped rows of bricks, taller toward the back
  const wt=(x,y,z)=>{const q=n1(x*3+y,z*5+y*7);return y===0&&q<.34||q<.10?4:q<.24?3:q<.29?6:2};
  const col=(x,z,h)=>{for(let y=-1;y<h;y++)setB(x,y,z,y===h-1&&n1(x,z+9)<.4?(n1(x+4,z)<.5?1:0):wt(x,y,z))};
  for(let x=-3;x<RW+3;x++)for(let i=0;i<3;i++){if(gap(x))continue;const nd=D.n&&Math.abs(x-mx)<=1;const h=2+i+(n1(x>>1,i*7)<.45?1:0);if(nd){for(let y=2;y<Math.max(3,h);y++)setB(x,y,-i,y===2&&i===0?5:wt(x,y,-i))}else col(x,-i,h)}
  for(let z=1;z<RH;z++)for(const s of[-1,1])for(let i=0;i<3;i++){const x=s<0?-i:RW-1+i,d=D[s<0?'w':'e']&&Math.abs(z-my)<=1,h=2+(i>0?i-1:0)+(n1(i*5+s,z>>1)<.4?1:0)-(z>RH-3&&i===0?1:0);if(d){for(let y=2;y<Math.max(3,h);y++)setB(x,y,z,y===2&&i===0?5:wt(x,y,z))}else col(x,z,Math.max(1,h))}
  // carved door posts
  if(D.n&&!tw)for(const x of[mx-2,mx+2])for(let y=0;y<3;y++)setB(x,y,0,y===2?5:2);for(const[k,x]of[['w',0],['e',RW-1]])if(D[k])for(const z of[my-2,my+2])for(let y=0;y<3;y++)setB(x,y,z,y===2?5:2);
  // things standing in the room
  const solo=[];for(let z=1;z<RH-1;z++)for(let x=1;x<RW-1;x++)if(at(x,z)===2){const nb=(at(x-1,z)===2)+(at(x+1,z)===2)+(at(x,z-1)===2)+(at(x,z+1)===2),wx=(x-9)*T,wz=(z-6)*T;if(nb){setB(x,0,z,n1(x,z)<.35?1:n1(x,z)<.6?0:n1(x,z)<.8?4:2);if(at(x-1,z)!==2&&at(x,z-1)!==2){extra.push({x:wx,y:T+.30,z:wz,s:1.1,k:.8});solo.push([wx,T,wz,.62,.28,.62,15])}}else{solo.push([wx,0,wz,1.5,.34,1.5,8],[wx,.34,wz,1.0,1.02,1.0,2],[wx,1.36,wz,1.42,.30,1.42,8]);extra.push({x:wx,y:1.72,z:wz,s:1.25,k:.8})}}
  const torch=[...(tw?torches.filter(t=>!(t.z<-H2+1&&Math.abs(t.x-xc)<8)):torches),...extra];TL=torch;mesh(rr);for(const q of solo)box(...q);
  // low front edge, so nothing hides the fight
  for(let x=0;x<RW;x++)if(!(D.s&&Math.abs(x-mx)<=1)){const q=n1(x,77);box((x-9)*T,0,zc+hh+.5,T,.42+(q<.3?.2:0),1.0,q<.35?4:q<.6?3:2,q)}if(D.s)for(const s of[-1,1]){box(xc+s*(DW+.5),0,zc+hh+.5,1.0,1.15,1.0,5);box(xc+s*(DW+.5),1.15,zc+hh+.5,1.25,.24,1.25,8)}
  // wall trims: buttresses with a ledge, and beams under the torches
  for(const x of[xc-hw*.62,xc+hw*.62]){box(x,0,-H2+.18,1.15,T*2,.5,2,.7);box(x,T*2,-H2+.12,1.4,.28,.8,8)}for(const s of[-1,1])for(const z of[zc-hh*.55,zc+hh*.55]){box(xc+s*(hw-.18),0,z,.5,T*1.7,1.15,2,.7);box(xc+s*(hw-.12),T*1.7,z,.8,.28,1.4,8)}
  // vines on the walls, sprouts on the floor
  const sprouts=[];
  if(!Z.nv)for(let i=0;i<26;i++){const k=i%3,y=Math.floor(rr()*2)+(rr()<.5?0:1);if(k===0){const x=1+Math.floor(rr()*(RW-2));if(D.n&&Math.abs(x-mx)<=1||!solid(x,y,0))continue;const a=(x-9.5)*T,c=y*T,z=-H2+.03;plane([[a,c,z],[a+T,c,z],[a+T,c+T,z],[a,c+T,z]],[0,0,1],12,.86,rr())}else{const s=k===1?-1:1,z=1+Math.floor(rr()*(RH-2));if(D[s<0?'w':'e']&&Math.abs(z-my)<=1||!solid(s<0?0:RW-1,y,z))continue;const x=xc+s*(hw-.03),a=(z-6.5)*T,c=y*T;s<0?plane([[x,c,a+T],[x,c,a],[x,c+T,a],[x,c+T,a+T]].reverse().map((p,j,A)=>A[[3,2,1,0][j]]),[1,0,0],12,.74,rr()):plane([[x,c,a],[x,c,a+T],[x,c+T,a+T],[x,c+T,a]],[-1,0,0],12,.74,rr())}}
  for(let i=0;i<(Z.nv?0:46);i++){const e=rr()<.75,x=xc+(e?(rr()<.5?-1:1)*(hw-.4-rr()*rr()*4):(rr()*2-1)*(hw-.5)),z=e?zc+(rr()*2-1)*(hh-.5):-H2+.5+rr()*2;if(at(Math.floor(x/T+9.5),Math.floor(z/T+6.5))!==0||wet.has(Math.floor(x/T+9.5)+32*Math.floor(z/T+6.5))||lane(Math.floor(x/T+9.5),Math.floor(z/T+6.5)))continue;const h=.45+rr()*.5,w=h*.5,t=rr()<.5?13:14,v=rr();sprouts.push([x,z,qn]);for(const[a,b]of[[1,1],[1,-1]])plane([[x-w*a,0,z-w*b],[x+w*a,0,z+w*b],[x+w*a,h,z+w*b],[x-w*a,h,z-w*b]],[0,1,0],t,1,v)}
  const cnt=qn*4;vg.setDrawRange(0,qn*6);for(const k in vb){const A=vg.attributes[k];A.clearUpdateRanges();A.addUpdateRange(0,cnt*A.itemSize);A.needsUpdate=true}
  for(const s of[-1,1]){add('cyl',xc+s*(hw-.7),.42,zc+hh-.4,.22,.84,.22,'#3a3640');add('cyl',xc+s*(hw-.7),.95,zc+hh-.4,1.0,.34,1.0,'#3a3640')}
  // a cracked wall hides a secret room: dark jagged gaps with a little light behind, and rubble on the floor
  if(room.crack){const k=room.crack,put=(u,y,w,h,c,g,o=.03)=>k==='n'?add('box',u,y,-H2+o,w,h,.05,c,g?{glow:1}:{}):add('box',(k==='w'?-1:1)*(W2-o),y,u,.05,h,w,c,g?{glow:1}:{});let u=-.55,y=.12;for(let i=0;i<13;i++){const w=.26+rr()*.22;put(u,y+.12,w,.28,'#070506');if(i%3===1){put(u+.05,y+.12,w*.4,.13,'#ffd890',1,.05);put(u+(rr()<.5?-.42:.42),y+.16,.44,.11,'#070506');put(u+(rr()<.5?-.66:.66),y+.34,.12,.34,'#070506')}u+=(rr()-.42)*.42;y+=.235}
   for(let i=0;i<9;i++){const a=(rr()-.5)*3,b=.35+rr()*1.1,q=.14+rr()*.26;k==='n'?add('box',a,q/2,-H2+b,q,q,q,'#8a8490',{ry:rr()*3}):add('box',(k==='w'?-1:1)*(W2-b),q/2,a,q,q,q,'#8a8490',{ry:rr()*3})}}
  if(room.type==='secret')for(const[x,z]of[[-3.4,-1.6],[3.4,-1.6],[-3.4,1.9],[3.4,1.9],[-5.2,.2],[5.2,.2]]){for(let i=0;i<7;i++)add('box',x+(rr()-.5)*1.1,.07+(i>4?.13:0),z+(rr()-.5)*.8,.24,.13,.24,i%3?'#ffd040':'#e8a020',{ry:rr()*3});add('cyl',x+.7,.3,z-.4,.15,.6,.15,'#e8dcc8');add('ball',x+.7,.70,z-.4,.1,.2,.1,'#ffb040',{glow:1})}
  if(z0===9||room.type==='boss')for(const n of NX){if(tw&&Math.abs(n)<W2*.5)continue;const x=xc+n*hw/W2;add('box',x+1.0,2.1,-H2+.05,.95,2.1,.06,b.acc);add('box',x+1.0,2.2,-H2+.09,.45,.45,.05,'#c89a48',{rz:.785});add('box',x+1.0,3.2,-H2+.08,1.15,.12,.12,'#6a4a30')}
  const free=(x,z)=>at(Math.floor(x/T+9.5),Math.floor(z/T+6.5))===0&&!wet.has(Math.floor(x/T+9.5)+32*Math.floor(z/T+6.5))&&Math.hypot(x-xc,z-zc)>3.2,c0={};for(const k in PR)c0[k]=PR[k].count;scatter(rr,Z,free,b.acc,RW===19?null:()=>{for(let i=0;i<40;i++){const x=xc+(rr()<.5?-1:1)*(hw-.4-rr()*rr()*3.4),z=zc+(rr()*2-1)*(hh-.3);if(free(x,z))return[x,z]}return[-W2+.6,-H2+.6]});for(const s of statues)s.visible=!tw&&(room.type==='start'||room.type==='boss');
  decor.length=0;for(const[x,z,q]of sprouts)if(q+2<=qn)decor.push({x,z,q,f:0,v:0});for(const k in PR)for(let i=c0[k];i<PR[k].count;i++){PR[k].getMatrixAt(i,o3.matrix);const e=o3.matrix.elements;decor.push({m:PR[k],i,x:e[12],y:e[13],z:e[14],f:0,v:0})}
  for(const k in PR){const m=PR[k];m.visible=m.count>0;if(m.count){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}}
  const nF=Math.min(MF,torch.length);for(let i=0;i<nF;i++){const t=torch[i];o3.position.set(t.x,t.y,t.z);o3.rotation.set(0,0,0);o3.scale.setScalar(t.s);o3.updateMatrix();for(const m of[F1,F2,F3])m.setMatrixAt(i,o3.matrix)}for(const m of[F1,F2,F3]){m.count=nF;m.instanceMatrix.needsUpdate=true}
  const sp=room.spikes||[];plate.count=Math.min(8,sp.length);spk.count=plate.count*5;plate.visible=spk.visible=sp.length>0;sp.slice(0,8).forEach(([tx,ty],i)=>{o3.position.set((tx-9)*T,.02,(ty-6)*T);o3.rotation.set(0,0,0);o3.scale.set(T*.8,.06,T*.8);o3.updateMatrix();plate.setMatrixAt(i,o3.matrix)});plate.instanceMatrix.needsUpdate=true;sh=-1;gy=room.locked?.05:-3.6;return torch}
 // Loose decoration (ice spikes, bones, mushrooms...) goes when its floor does: it drops into a hole, or shrinks away in fire.
 // kind(tx,ty) says what the floor is there: 2 = gone, 1 = burning.
 const decor=[],DM=new THREE.Matrix4();
 function sink(kind,dt){for(const d of decor){if(d.f===3)continue;if(!d.f){let k=0;for(const[a,b]of[[0,0],[.28,0],[-.28,0],[0,.28],[0,-.28]])k=Math.max(k,kind(Math.floor((d.x+a)/T+9.5),Math.floor((d.z+b)/T+6.5)));if(!k)continue;d.f=k;d.t=0}
   d.t+=dt;if(d.q!==undefined){const A=vg.attributes.position,s=Math.max(0,1-dt*3.2);if(d.f===2)d.v+=22*dt;for(let j=0;j<8;j++){const o=(d.q*4+j)*3+1;vb.position[o]=d.f===2?vb.position[o]-d.v*dt:vb.position[o]*s}if(d.t>(d.f===2?.55:1.3)){for(let j=0;j<8;j++)vb.position[(d.q*4+j)*3+1]=-60;d.f=3}A.addUpdateRange(d.q*12,24);A.needsUpdate=true;continue}
   d.m.getMatrixAt(d.i,DM);const e=DM.elements;if(d.f===2){d.v+=22*dt;e[13]-=d.v*dt;if(d.t>.55){for(let q=0;q<11;q++)e[q]=0;d.f=3}}else{const s=Math.max(0,1-dt*3.2);for(let q=0;q<11;q++)e[q]*=s;e[13]*=s;if(d.t>1.3){for(let q=0;q<11;q++)e[q]=0;d.f=3}}
   d.m.setMatrixAt(d.i,DM);d.m.instanceMatrix.needsUpdate=true}}
 const setSpikes=(room,h)=>{if(Math.abs(h-sh)<.004)return;sh=h;room.spikes.slice(0,8).forEach(([tx,ty],i)=>{[[0,0],[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]].forEach(([a,b],k)=>{o3.position.set((tx-9)*T+a,0,(ty-6)*T+b);o3.rotation.set(0,0,0);o3.scale.set(.3,1.15*h,.3);o3.updateMatrix();spk.setMatrixAt(i*5+k,o3.matrix)})});spk.instanceMatrix.needsUpdate=true};
 return{uni,hold,enter,tiles,scatter,rng,kit:{mat,atlasT,G1,FACE,UVQ,bright,lift,ZONE,zoneOf,flameM,haloM,T},setSpikes,sink,get spikeH(){return sh},frame(dt,room){const to=room.locked?.05:-3.6;if(Math.abs(gy-to)>.002){gy+=(to-gy)*Math.min(1,dt*9);for(const k in gates)gates[k].position.y=gy}},snapGates(){for(const k in gates)gates[k].position.y=gy},
  // show everything for one hidden frame while loading, so no graphics code is prepared mid-game
  showAll(on){for(const k in PR){PR[k].visible=on;PR[k].count=on?1:0}for(const s of statues)s.visible=on;plate.visible=spk.visible=on;plate.count=spk.count=on?1:0;F1.count=F2.count=F3.count=poolM.count=on?1:0}}}
