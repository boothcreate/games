// 3.6 rooms in 3D: the new goal rooms, the new staircases and what stands on the open floor.
// Everything is built once from boxes and then only moved; short-lived shapes use game3d's shared batches.
export function make36(C){
 const{THREE,keep,put,pools,X,Z,U,TS,TAU,ring,disk,glow,halo,cube,line,shade,spot,boxM,dung,tmpO,api}=C,{pCube,pStick,pLump,pBar}=pools;
 const K=api.K36,rnd=a=>(Math.random()*2-1)*a,clamp01=v=>v<0?0:v>1?1:v;
 // a flat coloured square on the floor, given in game pixels
 const sq=(p,x,y,w,d,c,a=1,h=.05)=>{tmpO.position.set(X(x),h,Z(y));tmpO.rotation.set(0,0,0);tmpO.scale.set(w*U,.02,d*U);put(p,c,a)};
 const group=(...list)=>{const g=new THREE.Group();g.add(...list);return g};
 const box=(w,h,d,c,x=0,y=0,z=0,ry=0,rz=0)=>{const m=boxM(w,h,d,c);m.position.set(x,y,z);m.rotation.set(0,ry,rz);return m};
 const lit=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:c,toneMapped:false}));m.position.set(x,y,z);return m};
 const chest=()=>{const q=dung.chest_gold.clone();q.scale.setScalar(1.05);return q};

 /* ---------- falling floor ---------- */
 const mkRune=()=>group(box(1.55,.16,1.55,'#5a5466',0,.08,0),box(1.25,.1,1.25,'#77708a',0,.2,0));
 function pit(x,y,t,i){sq(pCube,x,y,TS+.4,TS+.4,'#030207',1,.045);sq(pCube,x,y,11,11,'#120816',1,.058);if(i%3===0)glow(x,y,11,'#7a30b0',.18+.07*Math.sin(t*3+i))}
 function cracking(x,y,t){const f=Math.floor(t*9)%2;sq(pBar,x,y,TS-1,TS-1,'#ff5a1a',f?.42:.2,.07);for(const[a,b,c,d]of[[-6,-5,-1,0],[-1,0,6,2],[-1,0,1,6]])line(pStick,X(x+a),.08,Z(y+b),X(x+c),.08,Z(y+d),.09,'#0a0608')}
 function runes(Rn,g,t){const W=K.RW();if(!g.done)for(let i=0;i<g.st.length;i++){const s=g.st[i];if(!s)continue;const x=(i%W+.5)*TS,y=(Math.floor(i/W)+.5)*TS;s===2?pit(x,y,t,i):cracking(x,y,t)}
  const nx=g.runes.find(q=>!q.lit);g.runes.forEach((q,i)=>{const o=keep('rune'+i,mkRune),on=q===nx&&!g.done,big=q.lit||on,c=q.lit?'#7af4ff':on?'#ffb347':'#8a8298';o.position.set(X(q.x),0,Z(q.y));ring(q.x,q.y,7,c,.95,.27);ring(q.x,q.y,10,c,.45,.09,1);
   for(const[a,b,cc,d]of[[-3,3,0,-4],[0,-4,3,3],[-2,1,2,1]])line(pStick,X(q.x+a),.29,Z(q.y+b),X(q.x+cc),.29,Z(q.y+d),.11,c);
   cube(X(q.x),(big?1.4:.6)+Math.sin(t*3+i)*.12,Z(q.y),big?.34:.18,c);halo(X(q.x),big?1.4:.6,Z(q.y),big?3:1,c,big?.55:.25);glow(q.x,q.y,big?26:14,c,big?.5:.2);
   if(on){tmpO.position.set(X(q.x),2.6,Z(q.y));tmpO.rotation.set(0,0,0);tmpO.scale.set(.34,5.2,.34);put(pBar,c,.34+.14*Math.sin(t*6));ring(q.x,q.y,12+(t*9)%8,c,.6,.11,1)}})}

 /* ---------- mine cart ---------- */
 const mkCart=()=>{const g=group(box(2.1,.18,1.3,'#5a3a24',0,.42,0),box(2.25,.44,.14,'#8f563b',0,.66,.66),box(2.25,.44,.14,'#8f563b',0,.66,-.66),box(.14,.44,1.3,'#7a4a30',1.1,.66,0),box(.14,.44,1.3,'#7a4a30',-1.1,.66,0),
  box(2.4,.1,.16,'#c8ccd8',0,.91,.68),box(2.4,.1,.16,'#c8ccd8',0,.91,-.68),box(.1,.16,.16,'#ffd860',1.2,.7,.5),lit(.12,.16,.2,'#ffe890',1.24,.72,0));
  for(const x of[-.72,.72])for(const z of[-.6,.6]){g.add(box(.46,.46,.16,'#35343a',x,.26,z),box(.18,.18,.18,'#c8ccd8',x,.26,z+(z>0?.04:-.04)))}return g};
 function cart(Rn,g,t){const W=K.RW()*TS;for(let r=0;r<3;r++){const y=K.cartY(r);for(let x=TS-(g.scroll%14);x<W-TS;x+=14)if(x>TS+1)line(pStick,X(x),.07,Z(y-7),X(x),.07,Z(y+7),.2,'#6a4630');
    for(const d of[-5,5])line(pStick,X(TS),.13,Z(y+d),X(W-TS),.13,Z(y+d),.09,'#b8c0d4')}
  for(const o of g.objs){const y=K.cartY(o.row),x=X(o.x),z=Z(y);if(o.k==='rock'){disk(o.x,y,9,'#ff3a2a',.22,.09);ring(o.x,y,9,'#ff5a3a',.85,.1);tmpO.position.set(x,.5,z);tmpO.rotation.set(o.x*.03,o.x*.017,0);tmpO.scale.setScalar(.72);put(pLump,'#8a8494');shade(o.x,y,8)}
    else{const h=.6+Math.sin(t*5+o.x*.1)*.1;tmpO.position.set(x,h,z);tmpO.rotation.set(.78,t*3,.78);tmpO.scale.setScalar(.34);put(pCube,'#7af4ff');halo(x,h,z,1.5,'#40c8ff',.55);glow(o.x,y,10,'#40c8ff',.4)}}
  const c=keep('cart36',mkCart);c.position.set(X(g.x),g.done?0:g.lift*U,Z(g.y));shade(g.x,g.y,13);glow(g.x+10,g.y,30,'#ffd890',.2);
  if(!g.done&&g.lift<1)for(let i=0;i<2;i++){const u=(t*7+i*.5)%1;cube(X(g.x-13)-u*1.3,.12+u*.3,Z(g.y+(i?5:-5)),.1*(1-u)+.03,'#ffd060')}}

 /* ---------- sleeping vault ---------- */
 const mkGuard=()=>{const g=new THREE.Group(),legs=[-.17,.17].map(x=>{const a=new THREE.Group();a.position.set(x,.6,0);a.add(box(.26,.6,.3,'#2c2840',0,-.3,0));g.add(a);return a});
  g.add(box(.82,.76,.5,'#5a4a94',0,.98,0),box(.9,.14,.56,'#c89a48',0,.68,0),box(.56,.5,.5,'#e0b088',0,1.6,0),box(.66,.26,.62,'#a8b0c4',0,1.93,0),box(.14,.3,.64,'#e0a040',0,2.14,0),box(.1,.11,.05,'#1a1410',-.14,1.62,.26),box(.1,.11,.05,'#1a1410',.14,1.62,.26),box(.1,2.3,.1,'#8a6a44',.58,1.15,.12),box(.2,.4,.08,'#e8f0ff',.58,2.48,.12),box(.3,.3,.3,'#4a3a18',-.6,.9,.2),lit(.18,.2,.18,'#ffe080',-.6,.9,.2));g.userData.legs=legs;return g};
 const coneN=K.FAN+1,mkCone=()=>{const geo=new THREE.BufferGeometry(),pos=new Float32Array((coneN+1)*3),ix=[];for(let i=1;i<coneN;i++)ix.push(0,i+1,i);geo.setAttribute('position',new THREE.BufferAttribute(pos,3).setUsage(THREE.DynamicDrawUsage));geo.setIndex(ix);
  const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:'#b8a8ff',transparent:true,opacity:.24,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));m.frustumCulled=false;return m};
 function vault(Rn,g,t){if(!g.done){const o=keep('gchest',chest);o.position.set(X(g.cx),0,Z(g.cy));shade(g.cx,g.cy,10);glow(g.cx,g.cy,28,'#ffc040',.4);halo(X(g.cx),1,Z(g.cy),2.8,'#ffc040',.25);ring(g.cx,g.cy,15,'#ffd860',.4+.2*Math.sin(t*4),.09,1);
   if(g.keys.some(k=>!k.got)){line(pStick,X(g.cx-9),.55,Z(g.cy+9),X(g.cx+9),.55,Z(g.cy+9),.14,'#b8c0d4');tmpO.position.set(X(g.cx),.5,Z(g.cy+9)+.05);tmpO.rotation.set(0,0,0);tmpO.scale.set(.3,.36,.16);put(pCube,'#ffd860')}
   if(!g.alarm)g.keys.forEach((k,i)=>{if(k.got)return;const h=.75+Math.sin(t*3+i*2)*.14,a=t*2+i,cx=Math.cos(a)*.3,cz=Math.sin(a)*.3,wx=X(k.x),wz=Z(k.y);line(pStick,wx-cx,h,wz-cz,wx+cx,h,wz+cz,.11,'#ffd860');cube(wx-cx*1.3,h,wz-cz*1.3,.24,'#ffe890');cube(wx+cx*.9,h-.14,wz+cz*.9,.12,'#ffd860');halo(wx,h,wz,1.4,'#ffc040',.45);glow(k.x,k.y,13,'#ffc040',.35);ring(k.x,k.y,8,'#ffd860',.5,.09,1)})}
  if(g.alarm||g.done)return;g.guards.forEach((q,i)=>{const o=keep('guard'+i,mkGuard),u=o.userData,w=q.walk>0&&!q.out?Math.sin(t*9+i):0;o.position.set(X(q.x),q.out?.3:Math.abs(w)*.06,Z(q.y));o.rotation.set(q.out?-1.5:0,Math.PI/2-q.face,0,'YXZ');u.legs[0].rotation.x=w*.6;u.legs[1].rotation.x=-w*.6;shade(q.x,q.y,7);
    if(q.out)return;const m=keep('cone'+i,mkCone),a=m.geometry.attributes.position,warn=q.sus>.05;a.setXYZ(0,X(q.x),.1,Z(q.y));
    for(let k=0;k<coneN;k++){const an=q.face-K.SEE_A+k*2*K.SEE_A/K.FAN,l=q.fan[k];a.setXYZ(k+1,X(q.x+Math.cos(an)*l),.1,Z(q.y+Math.sin(an)*l))}a.needsUpdate=true;
    m.material.color.set(warn?q.sus>.55?'#ff2a1a':'#ff9a2a':'#a898ff');m.material.opacity=.22+q.sus*.35;
    const c=warn?'#ff7a3a':'#d8d0ff';for(const k of[0,K.FAN]){const an=q.face-K.SEE_A+k*2*K.SEE_A/K.FAN,l=q.fan[k];line(pBar,X(q.x),.12,Z(q.y),X(q.x+Math.cos(an)*l),.12,Z(q.y+Math.sin(an)*l),.07,c,.55)}})}

 /* ---------- the possessed idol ---------- */
 const mkIdol=()=>{const eyes=new THREE.MeshBasicMaterial({color:'#8a4a9a',toneMapped:false}),eye=x=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.34,.24,.1),eyes);m.position.set(x,2.82,.62);return m};
  const g=group(box(2.5,.3,2.2,'#3a3448',0,.15,0),box(1.9,.3,1.7,'#544a68',0,.45,0),box(1.25,1.4,.95,'#6a4a7a',0,1.3,0),box(1.6,1.15,1.2,'#8a6a94',0,2.6,0),box(.34,.9,.34,'#e8dcc0',-.9,3.3,0,0,.55),box(.34,.9,.34,'#e8dcc0',.9,3.3,0,0,-.55),eye(-.36),eye(.36),box(.8,.2,.1,'#2a1a2a',0,2.34,.62),box(.12,.14,.08,'#f4ecd8',-.22,2.4,.66),box(.12,.14,.08,'#f4ecd8',.22,2.4,.66),box(.36,1.0,.4,'#5a3a6a',-.86,1.4,.1,0,-.35),box(.36,1.0,.4,'#5a3a6a',.86,1.4,.1,0,.35),box(.5,.5,.1,'#c89a48',0,1.5,.5,0,.785));g.userData.eyes=eyes;return g};
 function idol(Rn,g,t){const o=keep('idol36',mkIdol),c=g.done?'#7a5a8a':g.rage?'#ff2020':g.ph==='judge'&&g.cmd?'#ff3030':g.cmd?'#ffd040':'#b060c0';o.position.set(X(g.x),0,Z(g.y));o.userData.eyes.color.set(c);shade(g.x,g.y,14);
  if(g.done)return;halo(X(g.x),2.8,Z(g.y)+.7,g.cmd?3.4:1.8,c,g.cmd?.45:.2);glow(g.x,g.y,30,c,g.cmd?.4:.2);if(g.cmd)spot(X(g.x),2.6,Z(g.y)+1.4,6,c,.6);if(g.rage)return;
  for(let i=0;i<6;i++){const a=i*TAU/6+t*.6;cube(X(g.x)+Math.cos(a)*1.9,.9+Math.sin(t*2+i)*.25,Z(g.y)+Math.sin(a)*1.9,.13,c)}
  const circle=r=>{ring(g.x,g.y,r,c,.9,.11);ring(g.x,g.y,r-2.5,c,.45,.1);for(let i=0;i<20;i++){const a=i*TAU/20+t*.3;cube(X(g.x+Math.cos(a)*r),.2,Z(g.y+Math.sin(a)*r),.14,c)}};
  if(g.cmd==='close'){circle(K.IDOL_NEAR);disk(g.x,g.y,K.IDOL_NEAR,c,.09)}if(g.cmd==='far')circle(K.IDOL_FAR);
  if(g.cmd==='light'){disk(g.lx,g.ly,16,'#fff0a0',.3);ring(g.lx,g.ly,16,'#fff0a0',1,.11);tmpO.position.set(X(g.lx),2.4,Z(g.ly));tmpO.rotation.set(0,0,0);tmpO.scale.set(1.4,4.8,1.4);put(pBar,'#ffe890',.18);glow(g.lx,g.ly,32,'#fff0a0',.5)}}


 /* ---------- staircase rooms ---------- */
 const mat=c=>new THREE.MeshBasicMaterial({color:c});
 const mkStair=(col,rail='#6a6672')=>()=>{const g=group(box(2.7,.05,2.5,'#050306',0,.045,0));g.children[0].material=mat('#050306');
  for(let i=0;i<5;i++){const c=new THREE.Color(col).lerp(new THREE.Color('#16141c'),.3+i*.13),b=boxM(2.3-i*.12,.1,.4,c);b.position.set(0,.13-i*.012,.92-i*.42);g.add(b)}
  for(const k of[-1,1])g.add(box(.34,.55,2.7,rail,k*1.4,.2,0),box(.5,1.3,.5,rail,k*1.4,.65,1.3),lit(.34,.34,.34,col,k*1.4,1.5,1.3));return g};
 const beam=(x,y,c,a,w=1.5,h=6)=>{tmpO.position.set(X(x),h/2,Z(y));tmpO.rotation.set(0,0,0);tmpO.scale.set(w,h,w);put(pBar,c,a)};
 // a shaft: steps winding down into the dark, seen through the missing floor
 const mkShaft=(w,d)=>()=>{const g=new THREE.Group(),floor=new THREE.Mesh(new THREE.BoxGeometry(w,.1,d),mat('#08050e'));floor.position.y=-4.2;g.add(floor);
  const rx=Math.min(3.4,w/2-1.1),rz=Math.min(2.6,d/2-1.1);for(let i=0;i<22;i++){const a=i*.52,b=boxM(1.5,.22,.8,new THREE.Color('#9a94a8').lerp(new THREE.Color('#140c20'),i/23));b.position.set(Math.cos(a)*rx,-.35-i*.17,Math.sin(a)*rz);b.rotation.y=-a;g.add(b)}
  g.add(box(.9,4.2,.9,'#3a3448',0,-2.3,0),box(1.2,.24,1.2,'#8a8692',0,-.16,0),lit(.5,.5,.5,'#c060ff',0,.28,0));return g};
 function spiral(Rn,rm,t){const i=rm.cleared?2:rm.ledge||0,x=9.5*TS,y=6.5*TS;
  if(i<2){const o=keep('shaft'+i,mkShaft(i?16.2:12.6,i?12.6:9));o.position.set(X(x),0,Z(y));for(let k=0;k<3;k++){const a=t*.7+k*TAU/3;cube(X(x)+Math.cos(a)*1.3,.2+Math.sin(t*2+k)*.3,Z(y)+Math.sin(a)*1.3,.14,'#c890ff')}halo(X(x),.3,Z(y),3.2,'#a040ff',.35)}
  else{ring(x,y,30,'#a060e0',.5,.1);ring(x,y,44,'#a060e0',.3,.09,1);for(let k=0;k<8;k++){const a=k*TAU/8+t*.25;cube(X(x+Math.cos(a)*37),.14,Z(y+Math.sin(a)*37),.14,'#c890ff')}}
  if(rm.ramp){const r=rm.ramp,o=keep('ramp36',mkStair('#e8b04a'));o.position.set(X(r.x),0,Z(r.y));ring(r.x,r.y,14+(t*10)%6,'#ffd860',.8,.11,1);beam(r.x,r.y,'#ffd860',.14+.06*Math.sin(t*5));glow(r.x,r.y,34,'#ffc040',.5)}}
 const mkSeal=()=>group(box(1.6,.14,1.6,'#4a4450',0,.07,0),box(1.1,.1,1.1,'#6a5a50',0,.18,0),lit(.42,.14,.42,'#ff9a3c',0,.28,0));
 function collapse(Rn,rm,t){const c=rm.col;if(!c||rm.stairs)return;const on=c.t>0,o=keep('cstair',mkStair('#c89a60','#7a6a54')),j=on?.07:0;o.position.set(X(c.x)+rnd(j),0,Z(c.y)+rnd(j));
  for(const[a,b,d,e]of[[-14,4,-6,-2],[-6,-2,-9,-9],[14,8,7,1],[7,1,10,-8],[-2,13,3,7]])line(pStick,X(c.x+a),.2,Z(c.y+b),X(c.x+d),.2,Z(c.y+e),.1,'#0a0608');
  if(!on){const s=keep('seal36',mkSeal);s.position.set(X(c.sx),0,Z(c.sy));ring(c.sx,c.sy,11+(t*8)%5,'#ff9a3c',.8,.11,1);glow(c.sx,c.sy,26,'#ff9a3c',.45);halo(X(c.sx),.4,Z(c.sy),1.8,'#ff9a3c',.4);
   for(let k=-1;k<=1;k++)line(pStick,X(c.x+k*7-3),.75,Z(c.y-9),X(c.x+k*7+3),.75,Z(c.y+11),.13,'#b8c0d4')}
  else{const u=clamp01(c.t/(c.t0||7)),hot=u<.35?'#ff3a2a':'#ffd860';ring(c.x,c.y,13+u*26,hot,.9,.12,1);beam(c.x,c.y,hot,.16+.08*Math.sin(t*9));glow(c.x,c.y,40,hot,.55);
   for(let k=0;k<7;k++){const v=(t*1.3+k*.143)%1;cube(X(c.x)+Math.sin(k*2.6)*1.5,2.6*(1-v),Z(c.y)+Math.cos(k*1.9)*1.3,.12,'#b8a890')}}}
 const mkKeeper=()=>{const g=group(box(1.7,.16,1.7,'#3a3448',0,.08,0),box(1.2,1.0,.85,'#5a3a78',0,.66,0),box(.98,.85,.7,'#6e4a90',0,1.55,0),box(.3,.8,.34,'#5a3a78',-.66,1.5,0,0,-.25),box(.3,.8,.34,'#5a3a78',.66,1.5,0,0,.25),box(.8,.62,.7,'#8a62aa',0,2.3,0),box(.56,.36,.1,'#0c0810',0,2.26,.34),lit(.12,.1,.06,'#ff5a3a',-.14,2.3,.4),lit(.12,.1,.06,'#ff5a3a',.14,2.3,.4),box(.9,.16,.8,'#c89a48',0,1.13,0),box(.12,2.7,.12,'#8a6a44',.95,1.35,.2),lit(.42,.42,.12,'#ffd860',.95,2.86,.2),box(.34,.12,.12,'#ffd860',1.12,2.42,.2),box(.26,.12,.12,'#ffd860',1.08,2.22,.2));g.scale.setScalar(1.25);return g};
 function keeper(Rn,rm,t){const k=rm.keeper;if(!k||k.st!=='wait')return;const o=keep('keeper36',mkKeeper);o.position.set(X(k.x),Math.sin(t*1.6)*.05,Z(k.y));o.rotation.y=Math.atan2(Rn.p.x-k.x,Rn.p.y-k.y)*.5;shade(k.x,k.y,11);
  ring(k.x,k.y,20,'#c43a8a',.55+.2*Math.sin(t*3),.1,1);glow(k.x,k.y,34,'#ff5a7a',.35);halo(X(k.x)+.95,2.86,Z(k.y)+.2,1.6,'#ffc040',.45)}
 function twin(Rn,rm,t){if(!rm.twin)return;rm.twin.forEach((s,i)=>{const c=api.PATHS[s.k].col,o=keep('tw'+i+s.k,mkStair(c));o.position.set(X(s.x),0,Z(s.y));for(const k of[-1,1])halo(X(s.x)+k*1.4,1.5,Z(s.y)+1.3,1.7,c,.5);glow(s.x,s.y,36,c,.45+.1*Math.sin(t*3+i*2));beam(s.x,s.y,c,.12+.05*Math.sin(t*3+i*2))})}
 function stairs(Rn,rm,t){const k=rm.stair;if(k==='spiral')spiral(Rn,rm,t);else if(k==='collapse')collapse(Rn,rm,t);else if(k==='keeper')keeper(Rn,rm,t);else if(k==='twin')twin(Rn,rm,t)}

 const GOAL={runes,cart,stealth:vault,idol};
 return{GOAL,stairs,sq,pit,cracking,group,box,lit,chest}}
