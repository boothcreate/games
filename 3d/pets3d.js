// 4.0 PETS in 3D: the two element looks of every pet (colours, grown parts, particles), the nap and the trick,
// and the small pictures on the pet page. The rules live in ../index.html (PETEL, PETPATH); this file only draws.
// Pictures are drawn with the game's own renderer (never a second WebGL context), at a spot far away from the room.
import * as THREE from 'three';

const TAU=Math.PI*2,rnd=i=>{const s=Math.sin(i*91.7)*43758.5;return s-Math.floor(s)};
const G={box:new THREE.BoxGeometry(1,1,1),oct:new THREE.OctahedronGeometry(1,0),cone:new THREE.ConeGeometry(1,1,5),ball:new THREE.IcosahedronGeometry(1,0),ring:new THREE.TorusGeometry(1,.12,5,18),arc:new THREE.TorusGeometry(1,.3,5,14,Math.PI*1.25),thick:new THREE.TorusGeometry(1,.26,5,14)};
G.cone.translate(0,.5,0);
const mats={},lam=(c,e=0)=>mats[c+e]||(mats[c+e]=new THREE.MeshLambertMaterial({color:c,emissive:e?c:'#000',emissiveIntensity:e,flatShading:true}));
const glass=(c,o)=>mats['g'+c+o]||(mats['g'+c+o]=new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false}));
const add=(to,geo,mat,sx,sy,sz,x,y,z,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.scale.set(sx,sy,sz);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);to.add(m);return m};

export function makePets3D({api,creMat,newBeast,world}){
 const EL=()=>api.PETEL;
 // the creature palette is redrawn in the element's three colours, by how light each pixel was; eyes (very dark) stay
 const elMats={};function elMat(elm,stage){const id=elm+stage;if(elMats[id])return elMats[id];const E=EL()[elm],m=creMat.clone(),
   u={petD:{value:new THREE.Color(E.dk)},petM:{value:new THREE.Color(E.col)},petL:{value:new THREE.Color(E.hi)},petA:{value:[0,.68,.82,.94][stage]}};
  m.onBeforeCompile=s=>{creMat.onBeforeCompile(s);Object.assign(s.uniforms,u);s.fragmentShader='uniform vec3 petD;uniform vec3 petM;uniform vec3 petL;uniform float petA;\n'+s.fragmentShader.replace('#include <map_fragment>',
   '#include <map_fragment>\n{vec3 c=diffuseColor.rgb;float l=dot(c,vec3(.3,.59,.11));if(l>.012){vec3 n=mix(petD,petM,smoothstep(.02,.2,l));n=mix(n,petL,smoothstep(.3,.66,l));diffuseColor.rgb=mix(c,n,petA);}}')};
  m.customProgramCacheKey=()=>'petel';const c=new THREE.Color(E.col);m.emissive=c.multiplyScalar(.025*stage+(elm==='void'?.04:0));m.emissiveMap=null;return elMats[id]=m}

 // how big a pet stands: bigger with every stage
 const size=(kind,stage)=>(kind==='slime'?.54:.9)*(stage?.84+.07*stage:1);

 /* ----- growing the parts of an element ----- */
 function dress(v,kind,elm,stage,hearts){const P=v.p,anim=[],own=[];v.pet={kind,elm,stage,hearts,anim,own,col:elm?EL()[elm].col:null};
  const put=(to,...a)=>{const m=add(to,...a);own.push(m);return m};
  const flame=(to,x,y,z,s,hi,col,i=0)=>{const a=put(to,G.cone,lam(col,.75),.07*s,.24*s,.07*s,x,y,z),b=put(to,G.cone,lam(hi,.95),.04*s,.15*s,.04*s,x,y+.01,z+.03*s);anim.push(t=>{const f=1+.3*Math.sin(t*13+i*2.1)+.15*Math.sin(t*7+i);a.scale.y=.24*s*f;b.scale.y=.15*s*(2-f);a.rotation.z=Math.sin(t*9+i)*.16;b.rotation.z=-a.rotation.z})};
  const crystal=(to,x,y,z,s,rz,rx,col,hi)=>{put(to,G.oct,lam(col,.45),.055*s,.17*s,.055*s,x,y,z,rx,0,rz);put(to,G.oct,glass(hi,.35),.075*s,.2*s,.075*s,x,y,z,rx,0,rz)};
  const spin=(n,r,y,speed,make)=>{const hold=new THREE.Group();v.in.add(hold);own.push(hold);const list=[];for(let i=0;i<n;i++){const q=new THREE.Group();make(q,i);hold.add(q);list.push(q)}anim.push(t=>{list.forEach((q,i)=>{const a=t*speed+i*TAU/n;q.position.set(Math.cos(a)*r,y+Math.sin(t*2.3+i*2)*.07,Math.sin(a)*r);q.rotation.y=t*2+i})})};
  if(elm){const E=EL()[elm],col=E.col,hi=E.hi,dk=E.dk;
   if(kind==='fox'){
    // tails: one, then three, then nine
    const tails=[P.tail],n=[1,3,9][stage-1];for(let i=1;i<n;i++){const m=P.tail.clone();for(let j=m.children.length-1;j>=0;j--)m.remove(m.children[j]);v.in.add(m);v.ms.push(m);own.push(m);tails.push(m)}
    // one swishes low; three and nine stand up behind it like a fan
    tails.forEach((m,i)=>{const u=n>1?i/(n-1)-.5:0,fan=u*(n>3?3.2:1.7),lift=n>3?1.22-(i%2)*.2:n>1?.95:.3,k=n>3?1.5+(i%2)*.12:1.35;m.scale.set(k*1.05,k,k*(n>3?1.2:1));m.position.y+=n>1?.08:0;
     if(elm==='fire')flame(m,0,.11,-.33,1.05,hi,col,i);else crystal(m,0,.09,-.38,.95,0,-1.25,col,hi);
     anim.push(t=>{m.rotation.set(lift+Math.sin(t*2.2+i*1.3)*.07,n>1?0:Math.sin(t*3)*.3,fan+Math.sin(t*3+i*.8)*.1,'ZXY')})});
    if(elm==='fire'){for(let i=0;i<2+stage;i++)flame(v.in,((i%2)-.5)*.1,.53,.2-i*.13,.9+.18*stage-i*.06,hi,col,i+4);
     if(stage>1){flame(P.head,-.14,.44,.08,.85,hi,col,11);flame(P.head,.14,.44,.08,.85,hi,col,12)}
     if(stage>2)for(let i=0;i<8;i++){const a=i*TAU/8;flame(v.in,Math.cos(a)*.22,.42+Math.sin(a)*.2,.3,.8,hi,col,i+20)}}
    else{for(let i=0;i<1+stage;i++){const z=.16-i*.14;crystal(v.in,0,.62+(i===1?.05:0),z,.9+.2*stage-i*.05,0,-.45,col,hi);if(stage>1&&i<stage){crystal(v.in,.13,.55,z-.05,.75,-.6,-.35,col,hi);crystal(v.in,-.13,.55,z-.05,.75,.6,-.35,col,hi)}}
     if(stage>1){crystal(P.head,0,.5,.16,1.1,0,.35,hi,col);put(P.head,G.oct,lam(hi,.8),.035,.05,.035,0,.27,.39)}
     if(stage>2)spin(5,.66,.62,1.1,q=>{for(let j=0;j<3;j++)add(q,G.box,lam(hi,.9),.17,.022,.022,0,0,0,0,0,j*Math.PI/3)})}
   }
   else if(kind==='owl'){
    const wingTip=(w,s,fn)=>{if(w)fn(w,s)};
    if(elm==='storm'){
     // a jagged crest, bolts on the wings, sparks around
     const zig=(to,x,y,z,s,tilt)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.z=tilt;to.add(g);own.push(g);add(g,G.box,lam(col,.8),.06*s,.18*s,.05*s,0,.06*s,0,0,0,-.55);add(g,G.box,lam(hi,.9),.06*s,.16*s,.05*s,0,.18*s,0,0,0,.6);add(g,G.cone,lam(col,.8),.04*s,.16*s,.04*s,-.035*s,.23*s,0,0,0,-.3);return g};
     const n=[2,3,5][stage-1];for(let i=0;i<n;i++){const u=n>1?i/(n-1)-.5:0;const g=zig(v.in,u*.34,1.08-Math.abs(u)*.12,.04,1+.12*stage-Math.abs(u)*.4,-u*1.5);anim.push(t=>{g.scale.y=1+.12*Math.max(0,Math.sin(t*11+i*4))})}
     if(stage>1)for(const[w,s]of[[P.wingL,1],[P.wingR,-1]])wingTip(w,s,(w,s)=>{zig(w,s*.52,.02,0,1.1,-s*1.6);zig(w,s*.44,-.14,0,.95,-s*2.1);if(stage>2)zig(w,s*.3,-.18,0,.9,-s*2.5)});
     if(stage>2)spin(5,.6,.66,3.2,q=>{add(q,G.oct,lam(hi,.95),.04,.1,.04,0,0,0,0,0,.5);add(q,G.oct,glass(col,.5),.08,.13,.08,0,0,0)})}
    else{
     // a crescent, a halo of night behind, little stars
     const moon=new THREE.Group();moon.position.set(0,1.4+.02*stage,.02);v.in.add(moon);own.push(moon);const s=.13+.03*stage;add(moon,G.arc,lam(hi,.85),s,s,s,0,0,0,0,0,Math.PI*.95);anim.push(t=>{moon.position.y=1.4+.02*stage+Math.sin(t*2)*.04});
     if(stage>1){for(const x of[-.17,0,.17])put(v.in,G.cone,lam(x?dk:col,x?.2:.5),.075,.5+(x?0:.12),.03,x,.42,-.24,Math.PI-.5,0,x*1.4);
      for(const[w,sd]of[[P.wingL,1],[P.wingR,-1]])for(let i=0;i<3;i++)put(w,G.oct,lam(hi,.9),.03,.045,.02,sd*(.2+i*.15),-.04-i*.04,.05)}
     if(stage>2){const halo=put(v.in,G.ring,lam(col,.8),.56,.56,.4,0,.74,-.32);anim.push(t=>{halo.rotation.z=t*.5});for(let i=0;i<6;i++){const a=i*TAU/6;put(halo,G.oct,lam(hi,.95),.09,.14,.09,Math.cos(a),Math.sin(a),0,0,0,a-Math.PI/2)}spin(3,.62,.86,1.4,q=>{add(q,G.oct,lam(hi,1),.035,.09,.035,0,0,0);add(q,G.oct,lam(hi,1),.035,.09,.035,0,0,0,0,0,Math.PI/2)})}}
   }
   else if(kind==='slime'){
    if(elm==='venom'){
     for(let i=0;i<3+stage*2;i++){const a=i*2.4,r=.3+.3*rnd(i+1),b=put(v.in,G.ball,lam(i%3?col:hi,.55),1,1,1,Math.cos(a)*r,1,Math.sin(a)*r),s=.07+.08*rnd(i);anim.push(t=>{const f=(t*(.35+.2*rnd(i+3))+rnd(i+5))%1;b.position.y=1.0-r*r*.6+f*.45;b.scale.setScalar(s*(f<.8?.4+f:(1-f)*6+.001))})}
     for(let i=0;i<stage*3;i++){const a=i*TAU/(stage*3)+.3;put(v.in,G.cone,lam(dk,.35),.09,.17+.08*rnd(i),.09,Math.cos(a)*.66,.15,Math.sin(a)*.66,Math.sin(a)*1.5,0,-Math.cos(a)*1.5)}}
    else{const spots=[[0,1.14,.02,0,0,1.5],[-.38,.98,-.1,.5,-.1,1.1],[.4,.96,0,-.55,0,1],[.1,.92,-.46,0,-.7,1.1],[-.55,.7,.1,.95,0,.9],[.56,.68,-.14,-1,-.1,.95],[-.2,1.04,.3,.25,.45,.8],[.24,1.0,-.28,-.3,-.5,.9]],n=[2,5,8][stage-1];
     for(let i=0;i<n;i++){const[x,y,z,rz,rx,s]=spots[i];crystal(v.in,x*1.05,y*1.03,z*1.05,s*(1.5+.25*stage),rz,rx,i%3===1?hi:col,i%3===1?col:hi)}
     if(stage>2)spin(4,1.02,.82,.9,q=>{crystal(q,0,0,0,1.5,0,0,hi,col)})}
    // the crown: gold at stage 2 and 3
    if(stage>1){const c=new THREE.Group();c.position.set(0,1.16+(elm==='crystal'?.02:0),elm==='crystal'?.34:.12);c.rotation.x=.18;v.in.add(c);own.push(c);const r=stage>2?.34:.25;add(c,G.ring,lam('#ffd23a',.35),r,r,r*1.5,0,0,0,Math.PI/2);for(let i=0;i<5+(stage>2?2:0);i++){const a=i*TAU/(5+(stage>2?2:0));add(c,G.cone,lam('#ffd23a',.4),.07,.17+(stage>2?.08:0),.07,Math.cos(a)*r,0,Math.sin(a)*r);add(c,G.oct,lam(col,.9),.035,.035,.035,Math.cos(a)*r*1.04,0,Math.sin(a)*r*1.04)}}
   }
   else if(kind==='drake'){
    const horn=(s,col2,glow)=>{for(const sd of[-1,1]){put(P.head,G.cone,lam(col2,glow),.055*s,.26*s,.055*s,sd*.1,.4,-.02,-.75,0,-sd*.35);if(stage>2)put(P.head,G.cone,lam(col2,glow),.038*s,.18*s,.038*s,sd*.14,.3,-.08,-1.2,0,-sd*.8)}};
    if(elm==='magma'){
     // glowing spikes of cooling rock down the back and tail
     for(let i=0;i<3+stage;i++){const u=i/(2+stage),z=.2-u*.55,s=(.8+.2*stage)*(1-u*.35);put(v.in,G.cone,lam(dk,.15),.07*s,.22*s,.06*s,0,.74-u*.16,z,-.7);const m=put(v.in,G.cone,lam(i%2?col:hi,.9),.035*s,.15*s,.03*s,0,.84-u*.16,z-.065,-.7);anim.push(t=>{m.scale.y=.15*s*(1+.35*Math.sin(t*4-i*1.3))})}
     if(stage>1){horn(1+.15*stage,dk,.2);for(let i=0;i<3;i++)put(P.tail,G.cone,lam(col,.85),.04,.14,.04,0,.08-i*.09,-.22-i*.22,-.8)}
     if(stage>2){for(const[w,sd]of[[P.wingL,1],[P.wingR,-1]]){for(let i=0;i<3;i++)flame(w,sd*(.45+i*.22),.34+i*.07,-.12-i*.04,1.1,hi,col,i+sd*3+7);w.scale.setScalar(1.18)}flame(P.tail,0,-.24,-.82,1.5,hi,col,3)}}
    else{
     horn(.9+.15*stage,col,.5);
     for(let i=0;i<2+stage;i++){const u=i/(1+stage);put(v.in,G.oct,lam(i%2?col:hi,.8),.035,.09,.035,0,.8-u*.2,.14-u*.5,-.6)}
     spin(stage*2,.55,.62,.9+stage*.2,(q,i)=>{add(q,G.ball,lam(dk,.2),.06,.06,.06,0,0,0);add(q,G.ball,glass(col,.55),.095,.095,.095,0,0,0)});
     if(stage>1)for(const[w,sd]of[[P.wingL,1],[P.wingR,-1]])for(let i=0;i<3;i++)put(w,G.oct,lam(hi,.95),.035,.035,.03,sd*(.42+i*.2),.24+i*.08,-.08-i*.04);
     if(stage>2){const g=new THREE.Group();g.position.set(0,.74,-.42);v.in.add(g);own.push(g);add(g,G.thick,lam(dk,.6),.5,.5,.3,0,0,0);add(g,G.ring,lam(col,1),.6,.6,.6,0,0,0);add(g,G.ball,glass(col,.3),.48,.48,.08,0,0,0);for(let i=0;i<7;i++){const a=i*TAU/7;add(g,G.cone,lam(hi,.8),.035,.17,.035,Math.cos(a)*.6,Math.sin(a)*.6,0,0,0,a-Math.PI/2)}anim.push(t=>{g.rotation.z=t*.7});for(const w of[P.wingL,P.wingR])w.scale.setScalar(1.12)}}
   }
   v.mat(elMat(elm,stage));for(const m of v.ms)m.material=v.mm}
  // three hearts: a gold collar with a tag
  if(hearts>=3){const at={fox:[v.in,0,.43,.35,.15,1.15],owl:[v.in,0,.66,.02,.285,Math.PI/2],drake:[v.in,0,.72,.34,.15,1.25]}[kind];{if(at){const[to,x,y,z,r,rx]=at;put(to,G.ring,lam('#ffd23a',.45),r,r,r*1.3,x,y,z,rx)}else for(const sd of[-1,1])put(v.in,G.cone,lam('#ffd23a',.45),.12,.26,.07,sd*.26,.24,.75,0,0,sd*Math.PI/2);
    const tag=kind==='slime'?[0,.24,.76]:kind==='owl'?[0,.6,.31]:[at[1],at[2]-at[4],at[3]+.06];put(v.in,G.oct,lam('#ffe890',.6),.055,.07,.04,...tag);put(v.in,G.oct,lam('#ff5a7a',.7),.025,.03,.025,tag[0],tag[1],tag[2]+.035)}}
  v.g.traverse(o=>{if(o.isMesh){o.frustumCulled=false}});return v}
 const tick=(v,t)=>{if(v.pet)for(const f of v.pet.anim)f(t)};

 /* ----- what drifts around it ----- */
 function aura(v,t,wx,wy,wz,F,k=1){const P=v.pet;if(!P||!P.elm)return;const E=EL()[P.elm],s=P.stage,n=[0,3,5,8][s];
  F.halo(wx,wy+.55,wz,(1.2+.45*s)*k,E.col,.1+.05*s);
  for(let i=0;i<n;i++){const u=(t*(.45+.3*rnd(i+2))+rnd(i))%1,a=i*2.4+t*.4,r=(.3+.35*rnd(i+4)+.06*s)*k,x=wx+Math.cos(a)*r,z=wz+Math.sin(a)*r,sm=(1-u)*k;
   switch(P.elm){
    case'fire':case'magma':F.cube(x,wy+.2+u*1.2*k,z,.09*sm+.015,u<.4?E.hi:E.col);break;
    case'frost':F.cube(x+Math.sin(t*3+i)*.1,wy+(1.4-u*1.3)*k,z,.05*k+.01,i%2?E.hi:E.col);break;
    case'storm':if(Math.floor(t*9+i*3)%4===0){const y=wy+(.3+.9*rnd(i+Math.floor(t*9)))*k;F.line(F.pBar,x,y,z,x+.14*k,y+.11*k,z,.035,E.hi,1);F.line(F.pBar,x+.14*k,y+.11*k,z,x+.1*k,y+.25*k,z,.03,E.col,1)}break;
    case'moon':F.cube(x,wy+(.2+u)*k,z,.045*Math.sin(u*Math.PI)*k+.008,E.hi);break;
    case'venom':F.cube(x,wy+.15+u*.9*k,z,.07*sm+.015,u>.7?E.hi:E.col);break;
    case'crystal':{const q=Math.max(0,Math.sin(t*4+i*2.3));if(q>.3){const y=wy+(.25+.9*rnd(i+1))*k;F.line(F.pBar,x-.09*q,y,z,x+.09*q,y,z,.022,E.hi,q);F.line(F.pBar,x,y-.09*q,z,x,y+.09*q,z,.022,E.hi,q)}break}
    case'void':{const q=1-u;F.cube(wx+Math.cos(a+u*3)*r*(.4+q),wy+(.6+Math.sin(i*2)*.45)*k,wz+Math.sin(a+u*3)*r*(.4+q),.08*u*k+.01,i%3?E.col:E.hi);break}}}}

 /* ----- curled up asleep, and the trick (u: 0..1 through it) ----- */
 function pose(v,t,nap,u){const I=v.in,s=v.s0||(v.s0=I.scale.x),kind=v.pet?v.pet.kind:v.n;
  if(u>0&&u<1){const hop=Math.sin(u*Math.PI);I.position.y=hop*(kind==='slime'?1.3:.9);
   if(kind==='fox'){I.rotation.x=-u*TAU;I.position.z=hop*.1}else if(kind==='drake'){I.rotation.z=u*TAU}else if(kind==='owl'){I.rotation.y=u*TAU*2}else{I.rotation.y=u*TAU;I.scale.set(s*(1-hop*.25),s*(1+hop*.45),s*(1-hop*.25))}v.posed=1;return}
  if(nap){if(kind!=='slime')I.scale.set(s*1.04,s*.7,s);else I.scale.set(s*(1.16+Math.sin(t*1.6)*.03),s*(.7+Math.sin(t*1.6)*.05),s*1.16);I.rotation.set(0,0,kind==='slime'?0:.16);I.position.y=kind==='owl'||kind==='drake'?-.1:0;
   const P=v.p;if(P.head)P.head.rotation.x=.42;for(const q of[P.legFL,P.legFR,P.legBL,P.legBR])if(q)q.rotation.x=1.35;if(P.wingL){P.wingL.rotation.z=-.95;P.wingR.rotation.z=.95}v.posed=1;return}
  if(v.posed){v.posed=0;I.rotation.set(0,0,0);I.position.set(0,0,0);I.scale.setScalar(s)}}

 /* ----- the pictures on the pet page ----- */
 function stage(C){const{R,cam,fx,begin,flush}=C,SX=-400,eye=new THREE.PerspectiveCamera(30,1.6,.1,40),keyL=new THREE.DirectionalLight('#fff4e0',0),bgs={},cache=new Map();let t=0,drawn=0,turnAt=0;
  const bg=col=>{let x=bgs[col];if(!x){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,70,4,64,64,86),k=new THREE.Color(col).convertLinearToSRGB();
    q.addColorStop(0,'rgb('+[k.r,k.g,k.b].map((v,i)=>Math.round(v*255*.26+[30,24,22][i])).join(',')+')');q.addColorStop(1,'#0d0a0b');g.fillStyle=q;g.fillRect(0,0,128,128);x=bgs[col]=new THREE.CanvasTexture(c);x.colorSpace=THREE.SRGBColorSpace}return x};
  function model(kind,elm,stg,hearts){const key=[kind,elm,stg,hearts].join();let v=cache.get(key);if(!v){v=newBeast(kind,size(kind,stg));dress(v,kind,elm,stg,hearts);if(!elm&&stg)v.mat(C.evoMat(kind,stg));v.g.visible=false;world.add(v.g);cache.set(key,v);if(cache.size>12){const[k0,old]=cache.entries().next().value;old.g.removeFromParent();cache.delete(k0)}}return v}
  function lit(run){const lights=[];for(const l of world.children)if(l.isHemisphereLight||l.isDirectionalLight&&l!==keyL){lights.push([l,l.intensity,l.color.clone(),l.groundColor&&l.groundColor.clone(),l.position.clone()]);
     l.color.set(l.isHemisphereLight?'#aab4e8':'#fff0d8');if(l.groundColor)l.groundColor.set('#5a3c30');l.intensity=l.isHemisphereLight?1.5:1.9;if(l.isDirectionalLight){l.position.set(SX-3,6,8);l.target.position.set(SX,0,0);l.target.updateMatrixWorld()}}
    try{run()}finally{for(const[l,i,c,g,p]of lights){l.intensity=i;l.color.copy(c);if(g)l.groundColor.copy(g);l.position.copy(p)}}}
  function snap(canvas,colour){const pr=R.getPixelRatio(),dom=R.domElement,k=Math.min(1,dom.width/canvas.width,dom.height/canvas.height),w=Math.floor(canvas.width*k),h=Math.floor(canvas.height*k);if(w<2||h<2)return;
    const was={bg:world.background,exp:R.toneMappingExposure,auto:R.shadowMap.autoUpdate};world.background=bg(colour);R.toneMappingExposure=1.15;R.shadowMap.autoUpdate=false;
    eye.aspect=w/h;eye.updateProjectionMatrix();R.setViewport(0,0,w/pr,h/pr);R.setScissor(0,0,w/pr,h/pr);R.setScissorTest(true);R.render(world,eye);R.setScissorTest(false);
    const sz=R.getSize(new THREE.Vector2());R.setViewport(0,0,sz.x,sz.y);world.background=was.bg;R.toneMappingExposure=was.exp;R.shadowMap.autoUpdate=was.auto;
    canvas.getContext('2d').drawImage(dom,0,dom.height-h,w,h,0,0,canvas.width,canvas.height);drawn++}
  function one(q,trickAt){const elm=q.els?q.els[Math.floor(t/2.4)%2]:q.el||'',v=model(q.kind,elm,q.evo|0,q.hearts|0),fly=q.kind==='owl'||q.kind==='drake',k=size(q.kind,q.evo|0),u=trickAt?(performance.now()-trickAt)/900:0;
    // how tall and wide each kind is, to fill the picture whatever its stage
    const[H,W]={fox:[[.95,1.45],[1.05,1.55],[1.3,1.75],[1.55,2.05]],owl:[[1.3,1.5],[1.55,1.5],[1.6,1.6],[1.7,1.75]],slime:[[1.5,2.1],[1.7,2.25],[1.85,2.45],[2.0,2.9]],drake:[[1.3,2.1],[1.35,2.1],[1.4,2.3],[1.55,2.5]]}[q.kind][q.evo|0];
    const h=H*k,half=Math.tan(15*Math.PI/180),dist=Math.max(h*1.42/(2*half),W*k*1.2/(2*half*(q.cv.width/q.cv.height||1.6)));
    lit(()=>{v.g.visible=true;v.g.position.set(SX,fly?.06+Math.sin(t*3)*.04:0,0);v.g.rotation.y=(q.kind==='fox'?.95:.55)+Math.sin(t*.55)*.55;v.step(q.dt,false,1);tick(v,t);pose(v,t,q.nap&&!(u>0&&u<1),u);
      const cy=h*.5+(u>0&&u<1?Math.sin(u*Math.PI)*.2:0);eye.position.set(SX,cy+dist*.26,dist*.966);eye.lookAt(SX,cy,0);eye.updateMatrixWorld();
      const quat=cam.quaternion.clone();cam.quaternion.copy(eye.quaternion);begin();fx.cube(SX,-.06,0,.001,'#000');if(elm)aura(v,t,SX,0,0,fx,k*.95);flush();
      snap(q.cv,elm?EL()[elm].col:'#8a7a6a');cam.quaternion.copy(quat);begin();flush();v.g.visible=false})}
  return{frame(list,dt,trickAt){t+=dt;if(!list.length)return;
     // the first picture moves every frame; with more than one (the two elements) they take turns, two a frame
     const n=list.length,m=Math.min(2,n);for(let i=0;i<m;i++){const q=list[(turnAt+i)%n];q.dt=dt*n/m;one(q,trickAt)}turnAt=(turnAt+m)%n},
    info:()=>({drawn,models:cache.size})}}

 return{elMat,size,dress,tick,aura,pose,stage}}
