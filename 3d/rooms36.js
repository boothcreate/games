// 3.6 rooms in 3D: the new goal rooms, the new staircases and what stands on the open floor.
// Everything is built once from boxes and then only moved; short-lived shapes use game3d's shared batches.
import {makeKeeper3} from './keeper3d.js?v=1';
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

 /* ---------- the Rolling Skull ---------- */
 const mkSkull=()=>{const eyes=new THREE.MeshBasicMaterial({color:'#ffb347',toneMapped:false}),in0=new THREE.Group(),eye=x=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.42,.42,.12),eyes);m.position.set(x,.12,1.12);return m};
  in0.add(box(2.2,1.7,2.1,'#e8dcc8',0,.25,0),box(1.8,2.1,1.8,'#e0d2ba',0,.3,0),box(1.7,1.5,2.4,'#e8dcc8',0,.25,-.05),box(2.5,1.1,1.6,'#dccdb2',0,.25,-.1),box(1.5,.6,1.5,'#d2c2a6',0,-.95,.25),box(.7,.72,.3,'#1a1410',-.5,.1,1.02),box(.7,.72,.3,'#1a1410',.5,.1,1.02),box(.26,.34,.2,'#1a1410',0,-.42,1.12),eye(-.5),eye(.5),box(1.3,.12,.1,'#1a1410',0,-.86,1.02));for(let i=0;i<5;i++)in0.add(box(.18,.32,.1,'#fff6e4',-.52+i*.26,-.78,1.06));
  in0.add(box(.1,.9,.1,'#8a7a62',.55,.9,1.0,0,.5),box(.1,.5,.1,'#8a7a62',.8,.6,1.02,0,-.6));const g=new THREE.Group();g.add(in0);g.userData={in0,eyes};return g};
 const mkCrystal=()=>{const g=group(box(1.6,.26,1.6,'#4a4650',0,.13,0),box(1.2,.2,1.2,'#6a6478',0,.34,0));for(const[x,z,h,w,r]of[[0,0,2.5,.62,.05],[-.4,.15,1.5,.4,.32],[.42,-.1,1.7,.42,-.28],[.1,.42,1.1,.34,.1]]){const m=lit(w,h,w,'#58c8e8',x,.4+h/2,z);m.rotation.set(0,.6,r);m.material.transparent=true;m.material.opacity=.86;g.add(m)}return g};
 function skull(Rn,g,t){g.pil.forEach((q,i)=>{const x=X(q.x),z=Z(q.y);if(q.b){for(let k=0;k<6;k++)cube(x+Math.sin(k*2.3+i)*.75,.12,z+Math.cos(k*1.7+i)*.6,.14+.05*(k%3),'#58c8e8');return}const o=keep('skp'+i,mkCrystal);o.position.set(x,0,z);shade(q.x,q.y,9);halo(x,1.6,z,2.6,'#58d8ff',.32+.08*Math.sin(t*3+i));glow(q.x,q.y,22,'#58d8ff',.35)});
  g.sk.forEach((s,i)=>oneSkull(s,i,t))}
 function oneSkull(s,i,t){if(s.st==='dead')return;const o=keep('skull36'+i,mkSkull),u=o.userData,w=s.st==='wind',dz=s.st==='dizzy',R=s.r*U,x=X(s.x),z=Z(s.y);o.position.set(x+(w?Math.sin(t*70)*.06:0),R*.95+(w?.25*(1-clamp01(s.t/(s.t0||.8))):0),z);o.scale.setScalar(R/1.25);o.rotation.set(0,Math.PI/2-s.a,0);
  // it tumbles forward while it moves and settles upright to look at you
  const tr=(s.roll*U/R)%TAU;u.a=dz||w?(u.a||0)*.82:tr>Math.PI?tr-TAU:tr;u.in0.rotation.set(w?-.35:dz?u.a+.15*Math.sin(t*6):u.a,0,dz?.18*Math.sin(t*4):0);u.eyes.color.set(dz?'#4a4038':w||s.st==='rush'?'#ff2a1a':'#ffb347');shade(s.x,s.y,14);
  if(w){for(let k=1;k<9;k++){const d=k*12,px=s.x+Math.cos(s.a)*d,py=s.y+Math.sin(s.a)*d;if(px<TS||py<TS||px>K.RW()*TS-TS||py>12*TS)break;cube(X(px),.1,Z(py),.2-k*.012,'#ff5a3a')}glow(s.x,s.y,30,'#ff3a2a',.45)}
  if(dz)for(let k=0;k<4;k++){const a=t*5+k*TAU/4;cube(x+Math.cos(a)*1.1,R*2+.5,z+Math.sin(a)*1.1,.15,'#ffe070')}}

 /* ---------- mine cart ---------- */
 const mkCart=()=>{const g=group(box(2.1,.18,1.3,'#5a3a24',0,.42,0),box(2.25,.44,.14,'#8f563b',0,.66,.66),box(2.25,.44,.14,'#8f563b',0,.66,-.66),box(.14,.44,1.3,'#7a4a30',1.1,.66,0),box(.14,.44,1.3,'#7a4a30',-1.1,.66,0),
  box(2.4,.1,.16,'#c8ccd8',0,.91,.68),box(2.4,.1,.16,'#c8ccd8',0,.91,-.68),box(.1,.16,.16,'#ffd860',1.2,.7,.5),lit(.12,.16,.2,'#ffe890',1.24,.72,0));
  for(const x of[-.72,.72])for(const z of[-.6,.6]){g.add(box(.46,.46,.16,'#35343a',x,.26,z),box(.18,.18,.18,'#c8ccd8',x,.26,z+(z>0?.04:-.04)))}return g};
 function cart(Rn,g,t){const W=K.RW()*TS;for(let r=0;r<3;r++){const y=K.cartY(r);for(let x=TS-(g.scroll%14);x<W-TS;x+=14)if(x>TS+1)line(pStick,X(x),.07,Z(y-7),X(x),.07,Z(y+7),.2,'#6a4630');
    for(const d of[-5,5])line(pStick,X(TS),.13,Z(y+d),X(W-TS),.13,Z(y+d),.09,'#b8c0d4')}
  for(const d of g.drops||[]){const y=K.cartY(d.row),u=clamp01(1-d.t);disk(g.x,y,11,'#ff3a2a',.18+u*.2,.09);ring(g.x,y,11,'#ff5a3a',.95,.11);tmpO.position.set(X(g.x),.6+d.t*5,Z(y));tmpO.rotation.set(t*4,t*3,0);tmpO.scale.setScalar(.8);put(pLump,'#8a8494')}
  for(const o of g.objs){const y=K.cartY(o.row),x=X(o.x),z=Z(y);if(o.k==='log'){const a=K.cartY(0)-9,b=K.cartY(2)+9;line(pStick,x,.42,Z(a),x,.42,Z(b),.72,'#8a5a30');line(pStick,x,.8,Z(a),x,.8,Z(b),.14,'#c89058');for(const q of[a,b])cube(x,.42,Z(q),.8,'#d9a066');line(pStick,X(o.x-9),.09,Z(a),X(o.x-9),.09,Z(b),.16,'#ff5a3a')}else if(o.k==='rock'){disk(o.x,y,9,'#ff3a2a',.22,.09);ring(o.x,y,9,'#ff5a3a',.85,.1);tmpO.position.set(x,.5,z);tmpO.rotation.set(o.x*.03,o.x*.017,0);tmpO.scale.setScalar(.72);put(pLump,'#8a8494');shade(o.x,y,8)}
    else{const h=.6+Math.sin(t*5+o.x*.1)*.1,c=o.gold?'#ffd860':'#7af4ff';tmpO.position.set(x,h,z);tmpO.rotation.set(.78,t*3,.78);tmpO.scale.setScalar(o.gold?.5:.34);put(pCube,c);halo(x,h,z,o.gold?2.6:1.5,o.gold?'#ffc040':'#40c8ff',.55);glow(o.x,y,o.gold?16:10,o.gold?'#ffc040':'#40c8ff',.4)}}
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
    if(q.lan){halo(X(q.x)-.3,1,Z(q.y),3.2,'#ffe080',.6);glow(q.x,q.y,36,'#ffc040',.45);cube(X(q.x),2.55+Math.sin(t*4)*.08,Z(q.y),.3,'#ffe890')}
    m.material.color.set(warn?q.sus>.55?'#ff2a1a':'#ff9a2a':q.lan?'#ffd860':'#a898ff');m.material.opacity=.22+q.sus*.35;
    const c=warn?'#ff7a3a':'#d8d0ff';for(const k of[0,K.FAN]){const an=q.face-K.SEE_A+k*2*K.SEE_A/K.FAN,l=q.fan[k];line(pBar,X(q.x),.12,Z(q.y),X(q.x+Math.cos(an)*l),.12,Z(q.y+Math.sin(an)*l),.07,c,.55)}})}

 /* ---------- the possessed idol ---------- */
 const mkIdol=()=>{const eyes=new THREE.MeshBasicMaterial({color:'#8a4a9a',toneMapped:false}),eye=x=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.34,.24,.1),eyes);m.position.set(x,2.82,.62);return m};
  const g=group(box(2.5,.3,2.2,'#3a3448',0,.15,0),box(1.9,.3,1.7,'#544a68',0,.45,0),box(1.25,1.4,.95,'#6a4a7a',0,1.3,0),box(1.6,1.15,1.2,'#8a6a94',0,2.6,0),box(.34,.9,.34,'#e8dcc0',-.9,3.3,0,0,.55),box(.34,.9,.34,'#e8dcc0',.9,3.3,0,0,-.55),eye(-.36),eye(.36),box(.8,.2,.1,'#2a1a2a',0,2.34,.62),box(.12,.14,.08,'#f4ecd8',-.22,2.4,.66),box(.12,.14,.08,'#f4ecd8',.22,2.4,.66),box(.36,1.0,.4,'#5a3a6a',-.86,1.4,.1,0,-.35),box(.36,1.0,.4,'#5a3a6a',.86,1.4,.1,0,.35),box(.5,.5,.1,'#c89a48',0,1.5,.5,0,.785));g.userData.eyes=eyes;return g};
 function idol(Rn,g,t){if(!g.done&&g.st){const W=K.RW();for(let i=0;i<g.st.length;i++){const s=g.st[i];if(!s)continue;const x=(i%W+.5)*TS,y=(Math.floor(i/W)+.5)*TS;s===2?pit(x,y,t,i):cracking(x,y,t)}
  // blocky flames on every burning tile
  for(let i=0;i<Rn.pm.length;i++){if(Rn.pm[i]!==5)continue;const x=(i%W+.5)*TS,y=(Math.floor(i/W)+.5)*TS;for(let k=0;k<2;k++){const q=(t*1.7+i*.37+k*.5)%1,h=.16+.30*(1-q);tmpO.position.set(X(x+(k?4:-4)+Math.sin(i*2.1+k)*2),.1+q*.5,Z(y+(k?-3:3)));tmpO.rotation.set(0,i+k,0);tmpO.scale.set(h*.8,h*1.3,h*.8);put(pCube,q<.45?'#ffd050':'#ff6a1a',.95)}}}const o=keep('idol36',mkIdol),c=g.done?'#7a5a8a':g.rage?'#ff2020':g.ph==='judge'&&g.cmd?'#ff3030':g.cmd?'#ffd040':'#b060c0';o.position.set(X(g.x),0,Z(g.y));o.userData.eyes.color.set(c);shade(g.x,g.y,14);
  if(g.done)return;halo(X(g.x),2.8,Z(g.y)+.7,g.cmd?3.4:1.8,c,g.cmd?.45:.2);glow(g.x,g.y,30,c,g.cmd?.4:.2);if(g.cmd)spot(X(g.x),2.6,Z(g.y)+1.4,6,c,.6);if(g.rage)return;
  for(let i=0;i<6;i++){const a=i*TAU/6+t*.6;cube(X(g.x)+Math.cos(a)*1.9,.9+Math.sin(t*2+i)*.25,Z(g.y)+Math.sin(a)*1.9,.13,c)}
  const circle=r=>{ring(g.x,g.y,r,c,.9,.11);ring(g.x,g.y,r-2.5,c,.45,.1);for(let i=0;i<20;i++){const a=i*TAU/20+t*.3;cube(X(g.x+Math.cos(a)*r),.2,Z(g.y+Math.sin(a)*r),.14,c)}};
  if(g.cmd==='close'){circle(K.IDOL_NEAR);disk(g.x,g.y,K.IDOL_NEAR,c,.09)}if(g.cmd==='far')circle(K.IDOL_FAR);
  if(g.cmd==='light'){for(const[a,b]of g.fk||[]){disk(a,b,16,'#ff8ad0',.16);ring(a,b,16,'#ff8ad0',.55,.09);glow(a,b,24,'#ff6ad0',.2)}disk(g.lx,g.ly,16,'#fff0a0',.3);ring(g.lx,g.ly,16,'#fff0a0',1,.11);tmpO.position.set(X(g.lx),2.4,Z(g.ly));tmpO.rotation.set(0,0,0);tmpO.scale.set(1.4,4.8,1.4);put(pBar,'#ffe890',.18);glow(g.lx,g.ly,32,'#fff0a0',.5)}}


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
 const keeper=makeKeeper3(C);
 function twin(Rn,rm,t){if(!rm.twin)return;rm.twin.forEach((s,i)=>{const c=api.PATHS[s.k].col,o=keep('tw'+i+s.k,mkStair(c));o.position.set(X(s.x),0,Z(s.y));for(const k of[-1,1])halo(X(s.x)+k*1.4,1.5,Z(s.y)+1.3,1.7,c,.5);glow(s.x,s.y,36,c,.45+.1*Math.sin(t*3+i*2));beam(s.x,s.y,c,.12+.05*Math.sin(t*3+i*2))})}
 function stairs(Rn,rm,t){const k=rm.stair;if(k==='spiral')spiral(Rn,rm,t);else if(k==='collapse')collapse(Rn,rm,t);else if(k==='keeper')keeper(Rn,rm,t);else if(k==='twin')twin(Rn,rm,t)}

 /* ---------- 3.8 puzzle rooms (the layout is in the room, K.pz()) ---------- */
 const at=(x,y)=>[(x+.5)*TS,(y+.5)*TS];
 const symbol=(s,x,y,z,k,w)=>{for(const[a,b,c,d]of K.PZ_SYM[s].l)line(pStick,X(x+a*k),y,Z(z+b*k),X(x+c*k),y,Z(z+d*k),w,K.PZ_SYM[s].c)};
 // mirrors
 const mkPost=()=>group(box(1.3,.2,1.3,'#4a4458',0,.1,0),box(.8,.24,.8,'#6a6478',0,.3,0),box(.3,.5,.3,'#8a7a5a',0,.6,0));
 const mkGlass=()=>group(box(1.75,.95,.14,'#b08a48',0,1.25,0),lit(1.52,.74,.18,'#bfe4ff',0,1.25,0),box(.22,1.15,.26,'#d9a860',-.9,1.25,0),box(.22,1.15,.26,'#d9a860',.9,1.25,0),lit(.5,.07,.2,'#ffffff',-.3,1.42,0));
 const mkLamp=()=>group(box(1.4,.3,1.4,'#4a4458',0,.15,0),box(.9,.9,.9,'#8a6a3a',0,.75,0),lit(.66,.66,.66,'#fff4c0',0,1.3,0),box(1,.18,1,'#8a6a3a',0,1.75,0));
 const mkCrys=()=>group(box(1.5,.3,1.5,'#3a3448',0,.15,0),box(1,.3,1,'#5a5270',0,.45,0));
 function mirrors(Rn,g,t){const q=K.pz(),b=g.beam;if(!q||!b)return;const lamp=keep('pzlamp',mkLamp),[sx,sy]=at(q.src[0],q.src[1]);lamp.position.set(X(sx),0,Z(sy));halo(X(sx),1.3,Z(sy),2.2,'#ffd860',.6);glow(sx,sy,26,'#ffe080',.45);
  q.m.forEach((c,i)=>{const[x,y]=at(c[0],c[1]),p=keep('pzpost'+i,mkPost),m=keep('pzglass'+i,mkGlass),want=c[2]?Math.PI/4:-Math.PI/4;p.position.set(X(x),0,Z(y));const u=m.userData;if(u.q!==q){u.q=q;u.a=want}u.a+=(want-u.a)*.3;m.position.set(X(x),0,Z(y));m.rotation.y=u.a;shade(x,y,9);ring(x,y,11,b.hit.includes(i)?'#ffe27a':'#8a86a0',.5,.09,1)});
  for(let i=1;i<b.pts.length;i++){const[ax,ay]=at(...b.pts[i-1]),[cx,cy]=at(...b.pts[i]),a=.85+.15*Math.sin(t*9+i);line(pStick,X(ax),1.25,Z(ay),X(cx),1.25,Z(cy),.17,'#ffe27a',a);line(pStick,X(ax),.08,Z(ay),X(cx),.08,Z(cy),.34,'#8a6a18',.8)}
  b.hit.forEach(i=>{const[x,y]=at(q.m[i][0],q.m[i][1]);halo(X(x),1.25,Z(y),1.7,'#ffd860',.55)});if(!b.lit){const[x,y]=at(...b.pts[b.pts.length-1]);halo(X(x),1.25,Z(y),1.2,'#ffd860',.5)}
  if(q.link){const[a,b]=q.link.map(i=>at(q.m[i][0],q.m[i][1]));line(pStick,X(a[0]),.09,Z(a[1]),X(b[0]),.09,Z(b[1]),.09,'#ffb030',.45+.2*Math.sin(t*3));for(const[x,y]of[a,b])ring(x,y,13,'#ffb030',.85,.11)}
  for(const c of q.coins||[])if(K.pzOnBeam(b,c)){const[x,y]=at(c[0],c[1]),h=.75+Math.sin(t*4+x)*.12;tmpO.position.set(X(x),h,Z(y));tmpO.rotation.set(0,t*3,0);tmpO.scale.set(.6,.6,.16);put(pCube,'#ffd860');halo(X(x),h,Z(y),1.7,'#ffc040',.55);glow(x,y,13,'#ffc040',.4)}
  const c=keep('pzcrys',mkCrys),[x,y]=at(q.cry[0],q.cry[1]),h=1.45+Math.sin(t*2.4)*.1,col=b.lit?'#fff4b0':'#9a80e0';c.position.set(X(x),0,Z(y));tmpO.position.set(X(x),h,Z(y));tmpO.rotation.set(0,t*(b.lit?3:.8),0);tmpO.scale.set(.62,1.3,.62);put(pCube,col);cube(X(x),h+.85,Z(y),.34,col);
  halo(X(x),h,Z(y),b.lit?5:2,b.lit?'#ffe27a':'#8a60d0',b.lit?.8:.3);glow(x,y,b.lit?44:20,b.lit?'#ffe27a':'#8a60d0',.5);ring(x,y,13,b.lit?'#ffe27a':'#b8a0ff',.6+.3*Math.sin(t*4),.11)}
 // plates and the wall that shows their order
 const mkPlate=()=>group(box(1.6,.14,1.6,'#6a6478',0,.07,0),box(1.32,.1,1.32,'#2c2836',0,.16,0));
 const mkTablet=n=>()=>{const w=n*1.9+.5,g=group(box(w,.07,2.2,'#1c1826',0,.04,0));for(const k of[-1,1])g.add(lit(w+.2,.09,.14,'#d9a066',0,.06,k*1.12),lit(.14,.09,2.3,'#d9a066',k*(w/2+.06),.06,0));return g};
 function plates(Rn,g,t){const q=K.pz();if(!q)return;q.pl.forEach((c,i)=>{const[x,y]=at(c[0],c[1]),on=K.pzLit(q,c[2]),o=keep('pzplate'+i,mkPlate);o.position.set(X(x),on?-.06:0,Z(y));symbol(c[2],x,.24,y,5.2,.19);if(on){ring(x,y,11,K.PZ_SYM[c[2]].c,.95,.3);glow(x,y,20,K.PZ_SYM[c[2]].c,.45)}});
  const n=q.seq.length,o=keep('pztab'+n,mkTablet(n)),cx=9.5*TS,cy=K.PZ_ROW*TS;o.position.set(X(cx),0,Z(cy));
  if(g.var===1){const ex=cx+((n-1)/2+1)*1.9/U;for(const[a,b,c,d]of[[7,0,-7,0],[-7,0,-2,-5],[-7,0,-2,5]])line(pStick,X(ex+a),.16,Z(cy+b),X(ex+c),.16,Z(cy+d),.22,'#ffd860')}
  K.pzStrip(g,q).forEach((o,i)=>{const s=o.s,gx=cx+(i-(n-1)/2)*1.9/U,col=K.PZ_SYM[s].c,done=o.done,next=g.var!==2&&i===(g.var===1?n-1-q.at:q.at)&&!g.done;if(o.hid){for(const[a,b,c,d]of[[-3,-4,3,-4],[3,-4,0,0],[0,0,0,2]])line(pStick,X(gx+a),.16,Z(cy+b),X(gx+c),.16,Z(cy+d),.2,'#6a6478');cube(X(gx),.16,Z(cy+5),.22,'#6a6478')}else symbol(s,gx,.16,cy,6,.22);
   if(done)sq(pCube,gx,cy+8,13,2,'#8ef070',1,.14);if(next){ring(gx,cy,8.5,col,.6+.4*Math.sin(t*5),.17,1);glow(gx,cy,18,col,.4)}if(i<n-1){const ax=gx+.95/U;for(const[a,b,c,d]of[[-2,0,2,0],[0,-2,2,0],[0,2,2,0]])line(pStick,X(ax+a),.15,Z(cy+b),X(ax+c),.15,Z(cy+d),.08,'#9a92a8')}})}
 // one careful walk: big slabs that light up under you, and the line you have walked
 const mkSlab=(c,top,e)=>()=>group(box(3.5,.1,3.5,c,0,.05,0),e?lit(3.0,.06,3.0,top,0,.12,0):box(3.0,.06,3.0,top,0,.12,0));
 function statues(Rn,g,t){const q=K.pz();if(!q||!q.sol)return;const L=q.path,at1=L[L.length-1];for(let i=0;i<q.W*q.H;i++){if(q.holes.includes(i))continue;const[x,y]=K.pzSlab(q,i),n=L.filter(v=>v===i).length,cur=i===at1&&!g.done,kind=cur?'c':n?'n':g.wrongT>0?'w':'o',
    o=keep('slab'+i+kind,kind==='c'?mkSlab('#8a74d8','#e8dcff',1):kind==='n'?mkSlab('#6a54b8','#a890f0',1):kind==='w'?mkSlab('#5a2a2a','#8a3a3a'):mkSlab('#3a3648','#57516a'));o.position.set(X(x),0,Z(y));
   if(n)glow(x,y,20,'#b8a0ff',cur?.6:.25);if(cur){ring(x,y,13+(t*7)%3,'#ffffff',.8,.2);halo(X(x),.5,Z(y),2.2,'#c8b0ff',.45)}
   if(i===q.start&&!L.length){const h=1.5+Math.sin(t*5)*.25;cube(X(x),h+.45,Z(y),.34,'#ffd860');cube(X(x),h,Z(y),.6,'#ffd860');cube(X(x),h-.42,Z(y),.28,'#ffd860');ring(x,y,11+(t*9)%5,'#ffd860',.9,.2);glow(x,y,26,'#ffc040',.5)}
   if(i===q.star){for(const[a,b,c,d]of[[0,-8,0,8],[-8,0,8,0],[-5,-5,5,5],[-5,5,5,-5]])line(pStick,X(x+a),.22,Z(y+b),X(x+c),.22,Z(y+d),.2,'#ffd860');halo(X(x),.5,Z(y),2,'#ffc040',.45)}
   if(i===q.dbl){ring(x,y,11,'#7af4ff',.95,.22);if(n<1)ring(x,y,7,'#7af4ff',.95,.22);glow(x,y,18,'#40c8ff',.35)}}
  for(let k=1;k<L.length;k++){const a=K.pzSlab(q,L[k-1]),b=K.pzSlab(q,L[k]);line(pStick,X(a[0]),.26,Z(a[1]),X(b[0]),.26,Z(b[1]),.24,'#ffffff',.9)}}
 // blocks, marks and the lever
 const mkBlock=(c,top)=>()=>group(box(1.56,1.2,1.56,c,0,.62,0),box(1.66,.18,1.66,top,0,1.26,0),box(1.66,.18,1.66,top,0,.14,0),box(.7,.1,.7,'#3a2a18',0,1.37,0),box(.3,.14,.3,top,0,1.39,0));
 const mkMark=()=>{const g=group(box(1.6,.05,1.6,'#173a22',0,.03,0));for(const k of[-1,1])g.add(lit(1.6,.07,.14,'#8ef0a0',0,.06,k*.73),lit(.14,.07,1.6,'#8ef0a0',k*.73,.06,0));g.add(lit(.34,.07,.34,'#8ef0a0',0,.06,0));return g};
 const mkLever=()=>group(box(1.4,.3,1,'#5a5466',0,.15,0),box(1,.16,.3,'#2a2532',0,.36,0),box(.2,1.3,.2,'#d9a066',.3,.9,0,0,-.5),box(.44,.44,.44,'#ff5a4a',.66,1.5,0));
 function blocks(Rn,g,t){const q=K.pz(),B=K.PZ_B;if(!q||!g.anim)return;const x0=B.x0*TS,x1=(B.x1+1)*TS,y0=B.y0*TS,y1=(B.y1+1)*TS;for(const[a,b,c,d]of[[x0,y0,x1,y0],[x1,y0,x1,y1],[x1,y1,x0,y1],[x0,y1,x0,y0]])line(pStick,X(a),.06,Z(b),X(c),.06,Z(d),.14,'#b8a878');
  q.marks.forEach((m,i)=>{const[x,y]=at(m[0],m[1]),o=keep('pzmark'+i,mkMark),au=g.gold&&q.gm[0]===m[0]&&q.gm[1]===m[1];o.position.set(X(x),0,Z(y));if(au){ring(x,y,12,'#ffd860',.95,.13);halo(X(x),.3,Z(y),2,'#ffc040',.4)}if(!g.done)glow(x,y,au?22:15,au?'#ffc040':'#40e070',.3+.12*Math.sin(t*3+i))});
  q.b.forEach((c,i)=>{const a=g.anim[i],on=q.marks.some(m=>m[0]===c[0]&&m[1]===c[1]),au=i===0&&g.gold,hv=i===0&&g.heavy,o=keep('pzblk'+i+(on?'g':au?'a':hv?'h':''),on?mkBlock('#3f8a54','#9af0b0'):au?mkBlock('#b88a20','#ffe070'):hv?mkBlock('#8a2a2a','#d05a4a'):mkBlock('#8f6a42','#d0a870'));o.position.set(X(a.x),0,Z(a.y));shade(a.x,a.y,11);if(on)halo(X(a.x),1.4,Z(a.y),2,'#60ff90',.35)});
  const[x,y]=at(K.PZ_LEVER[0],K.PZ_LEVER[1]),o=keep('pzlever',mkLever);o.position.set(X(x),0,Z(y));ring(x,y,11,'#ffd860',.5+.2*Math.sin(t*3),.1,1);if(g.lv>0){const u=Math.min(1,g.lv/.9);for(let k=0;k<u*16;k++){const a=k*TAU/16-Math.PI/2;cube(X(x+Math.cos(a)*13),.4,Z(y+Math.sin(a)*13),.22,'#ffe890')}}}

 const GOAL={runes,skull,cart,stealth:vault,idol,mirrors,plates,statues,blocks};
 return{GOAL,stairs,sq,pit,cracking,group,box,lit,chest}}
