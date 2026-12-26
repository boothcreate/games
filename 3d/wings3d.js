// 4.3: the wings that only relics give, one design per relic. Each is a flat fan of simple solid shapes, joined into one mesh a side.
// Drawn for the hero's left side with the hinge at 0,0: x goes out, y up, z back is minus. The other side is its mirror (unless a design says otherwise).
import * as THREE from 'three';
import {mergeGeometries} from './lib/BufferGeometryUtils.js';

const TAU=Math.PI*2,nz=g=>{const a=g.index?g.toNonIndexed():g;a.deleteAttribute('uv');return a};
const ext=(pts,d=1)=>{const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p)));const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,steps:1,curveSegments:3});g.translate(0,0,-d/2);return nz(g)};
const G={
 box:nz(new THREE.BoxGeometry(1,1,1)),gem:nz(new THREE.OctahedronGeometry(.5)),cone:nz(new THREE.ConeGeometry(.5,1,5)),ball:nz(new THREE.IcosahedronGeometry(.5,1)),
 coin:nz(new THREE.CylinderGeometry(.5,.5,1,10).rotateX(Math.PI/2)),rod:nz(new THREE.CylinderGeometry(.5,.5,1,6)),ring:nz(new THREE.TorusGeometry(.42,.08,4,12)),
 // these four start at 0 and grow upward
 fea:ext([[-.2,0],[-.5,.35],[-.42,.78],[0,1],[.42,.78],[.5,.35],[.2,0]]),
 leaf:ext([[0,0],[-.5,.4],[-.3,.75],[0,1],[.3,.75],[.5,.4]]),
 fang:ext([[-.5,0],[-.32,.5],[.25,1],[.2,.5],[.5,0]]),
 rag:ext([[-.4,0],[-.5,.8],[-.28,.72],[-.12,1],[.08,.76],[.3,.94],[.5,.7],[.4,0]]),
 bolt:ext([[-.1,0],[-.5,.5],[-.02,.46],[-.3,1],[.5,.4],[.04,.45],[.3,0]]),
 moon:ext([[.1,-.5],[-.25,-.42],[-.48,-.12],[-.48,.15],[-.25,.42],[.1,.5],[-.1,.25],[-.17,0],[-.1,-.25]])};

// D[relic](add, side): add(shape, x, y, sx, sy, angle, colour, {z, d: depth, g: glow 0..1, o: how far it stands out on both faces})
const fan=(n,f)=>{for(let i=0;i<n;i++)f(i,n>1?i/(n-1):0)};
const D={
 // a sunrise: gold feathers with white tips around half a sun
 dawnbreaker:a=>{fan(7,(i,k)=>{const r=-.15-k*1.75,l=1.25-Math.abs(k-.3)*.55;a('fea',.12,.05,.23,l,r,i%2?'#e8a92a':'#fbd84a',{z:-i*.015,g:.25});a('fea',.12-Math.sin(r)*l*.62,.05+Math.cos(r)*l*.62,.14,l*.44,r,'#fffbe0',{z:-i*.015,o:.05,g:.7})});a('coin',.1,.05,.42,.42,0,'#fff3a0',{o:.08,d:.1,g:.9})},
 // a wall of royal shields
 kingsguard:a=>{fan(4,(i,k)=>{const x=.28+i*.27,y=.32-k*.62+Math.sin(k*3)*.2,s=.52-k*.13;a('coin',x,y,s*1.12,s*1.2,0,'#e8c050',{z:-i*.05,d:.07});a('coin',x,y,s*.9,s*.98,0,'#2f6fb0',{z:-i*.05,o:.03,d:.08});a('box',x,y,s*.12,s*.8,0,'#5fcde4',{z:-i*.05,o:.08,d:.04,g:.6});a('box',x,y+s*.08,s*.6,s*.12,0,'#5fcde4',{z:-i*.05,o:.08,d:.04,g:.6})});a('fea',.1,.2,.16,.85,-.35,'#e8c050',{z:-.1})},
 // riveted iron, red hot at the edges
 ironheart:a=>{fan(5,(i,k)=>{const r=-.35-k*1.45,l=1.15-k*.4;a('fang',.1,.02,.3,l,r,i%2?'#4a4650':'#5e5a66',{z:-i*.03,d:.09});a('fang',.13-Math.sin(r)*l*.3,.02+Math.cos(r)*l*.3,.11,l*.68,r,'#ff5030',{z:-i*.03,o:.045,d:.05,g:.9});a('ball',.1-Math.sin(r)*.28,.02+Math.cos(r)*.28,.08,.08,0,'#c8c4d0',{z:-i*.03,o:.07})});a('ball',.12,.02,.26,.3,0,'#ac3232',{o:.06,d:.2,g:.6})},
 // a constellation: stars joined by lines of light
 starsoul:a=>{const P=[[.1,.1,.2],[.42,.62,.17],[.85,1,.26],[1.15,.52,.16],[.78,.28,.2],[1.05,-.12,.14],[.62,-.4,.2],[.32,-.2,.12]],L=[[0,1],[1,2],[2,3],[3,4],[4,0],[4,5],[5,6],[6,7],[7,0]];for(const[i,j]of L){const[p,q]=[P[i],P[j]],x=q[0]-p[0],y=q[1]-p[1];a('box',(p[0]+q[0])/2,(p[1]+q[1])/2,.035,Math.hypot(x,y),Math.atan2(-x,y),'#c8a8ff',{d:.03,g:.8})}for(const[x,y,s]of P){a('gem',x,y,s*.7,s*1.7,0,'#ffffff',{d:.1,g:1,o:.02});a('gem',x,y,s*1.7,s*.7,0,'#a26cff',{d:.09,g:.9})}},
 // an open book: pages fanned out of a leather spine, runes on them
 eternity:a=>{fan(6,(i,k)=>{const r=-.3-k*1.5,l=1.12-k*.25,c=.55*l;a('box',.1-Math.sin(r)*c,.05+Math.cos(r)*c,.36,l*.86,r,i%2?'#d8c8a0':'#f4ead0',{z:-i*.035,d:.025});for(const q of[.45,.62,.79])a('box',.1-Math.sin(r)*l*q,.05+Math.cos(r)*l*q,.2,.05,r,'#5fcde4',{z:-i*.035,o:.02,d:.02,g:.9})});a('box',.05,.05,.16,.8,-.2,'#6a3a22',{o:.03,d:.12});a('box',.05,.28,.2,.07,-.2,'#e8c050',{o:.05,d:.13});a('box',.09,-.18,.2,.07,-.2,'#e8c050',{o:.05,d:.13})},
 // a torn cloak of the void with small eyes of light
 voidmantle:a=>{fan(5,(i,k)=>{const r=-.5-k*1.5,l=1.3-k*.35;a('rag',.05,.12,.4,l,r,i%2?'#1c1030':'#2c1848',{z:-i*.03,d:.04});a('rag',.05,.12,.27,l*.72,r,'#5a2a9a',{z:-i*.03,o:.025,d:.03,g:.3})});for(const[x,y,s]of[[.5,.5,.14],[.85,.25,.18],[.6,-.15,.12],[1.05,.6,.1]]){a('ball',x,y,s,s,0,'#0c0616',{o:.05,d:s});a('ring',x,y,s*1.7,s*1.7,0,'#b070ff',{o:.05,d:.3,g:1})}},
 // long wind blades and curls of air
 whisperwind:a=>{fan(6,(i,k)=>{const r=-.7-k*1.15,l=1.42-k*.5;a('leaf',.08,.12-k*.12,.17,l,r,i%2?'#c8f8a0':'#7fd84a',{z:-i*.02,d:.04,g:.3})});for(const[x,y,s]of[[.75,.78,.42],[1.1,.2,.32],[.6,-.32,.26]]){a('moon',x,y,s,s,-1.2,'#f0ffe0',{o:.06,d:.05,g:.7});a('moon',x+s*.1,y-s*.1,s*.5,s*.5,1.9,'#c8f8a0',{o:.07,d:.05,g:.7})}},
 // bat wings
 nightfang:a=>{const tip=[[1.3,.62],[1.18,.08],[.86,-.32],[.45,-.5]];const pts=[[0,.1],[.42,.78],[1.3,.62],[1.02,.32],[1.18,.08],[.86,.02],[.86,-.32],[.58,-.12],[.45,-.5],[.24,-.2],[0,-.25]];a(ext(pts,1),0,0,1,1,0,'#4a1236',{d:.035,z:-.03});for(const[x,y]of tip){const X=x-.42,Y=y-.78;a('box',.42+X/2,.78+Y/2,.055,Math.hypot(X,Y),Math.atan2(-X,Y),'#c43a8a',{d:.06,g:.3});a('fang',x,y,.08,-.16,0,'#f8e8f0',{d:.06})}a('box',.21,.44,.09,.82,-.55,'#2a0c20',{d:.1});a('fang',.42,.76,.12,.3,.25,'#f8e8f0',{d:.09})},
 // dark hunting feathers, each with a watching eye
 huntersveil:a=>{fan(7,(i,k)=>{const r=-.25-k*1.7,l=1.2-Math.abs(k-.4)*.4;a('fea',.06,.08,.24,l,r,i%2?'#16382e':'#1f5040',{z:-i*.02,d:.05});const x=.06-Math.sin(r)*l*.74,y=.08+Math.cos(r)*l*.74;a('gem',x,y,.13,.24,r,'#8affc8',{z:-i*.02,o:.03,d:.06,g:.8});a('gem',x,y,.05,.18,r,'#06120e',{z:-i*.02,o:.05,d:.06})})},
 // skeleton wings: finger bones with grave light in the joints
 gravecaller:a=>{const bone=(x,y,X,Y,w)=>{const dx=X-x,dy=Y-y,l=Math.hypot(dx,dy);a('rod',(x+X)/2,(y+Y)/2,w,l,Math.atan2(-dx,dy),'#e8e0cc',{d:w});a('ball',X,Y,w*1.7,w*1.7,0,'#f6f0e0',{d:w*1.7})};bone(0,0,.4,.66,.1);a('ball',.4,.66,.24,.24,0,'#99e550',{g:1,d:.24});for(const[x,y,X,Y]of[[.9,.92,1.38,.66],[.92,.52,1.22,.08],[.72,.24,.88,-.28],[.5,.16,.48,-.42]]){bone(.4,.66,x,y,.07);bone(x,y,X,Y,.055);a('ball',x,y,.13,.13,0,'#99e550',{g:1,d:.16})}},
 // a fly's wings, with green plague bubbles
 plaguejar:a=>{for(const[r,l,w,z]of[[-.75,1.35,.5,0],[-1.75,1,.42,-.05]]){a('leaf',.05,.08,w,l,r,'#4a7a24',{z,d:.03});a('leaf',.05-Math.sin(r)*.06,.08+Math.cos(r)*.06,w*.82,l*.88,r,'#b8e070',{z,o:.015,d:.03,g:.35});for(const q of[-.16,0,.16])a('box',.05-Math.sin(r+q)*l*.45,.08+Math.cos(r+q)*l*.45,.022,l*.74,r+q,'#3a5a1c',{z,o:.035,d:.02})}for(const[x,y,s]of[[.55,.85,.17],[1.12,.45,.13],[.72,-.42,.19],[1.05,-.1,.1],[.3,.62,.11]])a('ball',x,y,s,s,0,'#8aff3a',{o:.07,d:s,g:.8})},
 // ribs burning with cold soul fire
 lichcrown:a=>{fan(5,(i,k)=>{const y=.55-k*.95,x=.95-Math.abs(k-.35)*.5;a('rod',x*.45,y*.7+.05,.075,x*.9,-1.35-k*.35,'#dcd4c4',{d:.08});a('fang',x*.85,y*.9,.14,.5,-1-k*.5,'#efe8d8',{d:.08});a('leaf',x*1.02,y*.9+.12,.2,.42,-.3,'#5fcde4',{o:.03,d:.08,g:.9});a('leaf',x*1.02,y*.9+.14,.1,.24,-.3,'#eaffff',{o:.07,d:.08,g:1})})},
 // axe heads, jagged and red
 bloodreaver:a=>{fan(4,(i,k)=>{const r=-.45-k*1.45,l=1.12-k*.3,x=.05-Math.sin(r)*l,y=.05+Math.cos(r)*l;a('box',.05-Math.sin(r)*l/2,.05+Math.cos(r)*l/2,.07,l,r,'#4a2420',{z:-i*.03,d:.07});a('moon',x,y,.46,.6,r+Math.PI*1.5,'#d04a3a',{z:-i*.03,d:.06,g:.25});a('moon',x-Math.sin(r)*.05,y+Math.cos(r)*.05,.3,.46,r+Math.PI*1.5,'#ffd8d0',{z:-i*.03,o:.03,d:.05,g:.3})})},
 // lotus petals
 heavenfist:a=>{for(const[n,l,w,c,z,g]of[[5,1.22,.42,'#e8963a',0,.15],[4,.92,.36,'#f6c860',.04,.25],[3,.6,.28,'#fff2c0',.08,.5]])fan(n,(i,k)=>{a('leaf',.05,.05,w,l*(1-k*.18),-.25-k*1.65,c,{z:-i*.01,o:z,d:.05,g})});a('ball',.08,.05,.22,.22,0,'#fff8d8',{o:.1,g:.9,d:.16})},
 // a living branch
 worldroot:a=>{const T=[[0,-.1,.4,.42],[.4,.42,.85,.7],[.85,.7,1.28,.72],[.4,.42,.82,.2],[.82,.2,1.2,-.02],[.3,.28,.55,-.35]];T.forEach(([x,y,X,Y],i)=>a('rod',(x+X)/2,(y+Y)/2,.12-i*.012,Math.hypot(X-x,Y-y)*1.08,Math.atan2(-(X-x),Y-y),'#6a4426',{d:.12-i*.012}));const L=[[.4,.5,.2],[.6,.62,-.5],[.85,.75,.3],[1.05,.76,-.4],[1.28,.74,-1.1],[1,.62,-2.2],[.65,.3,-2.6],[.84,.22,-.6],[1.05,.1,-2.4],[1.2,0,-1.6],[.42,-.02,-1.2],[.55,-.32,-2.4],[.5,-.2,2.4]];L.forEach(([x,y,r],i)=>a('leaf',x,y,.22,.4,r,['#59c135','#3d9a2a','#a8e860'][i%3],{z:-(i%2)*.06,o:.04,d:.04,g:.2}));for(const[x,y]of[[.7,.72],[1.12,.12]])a('ball',x,y,.12,.12,0,'#ff8ac0',{o:.09,g:.5,d:.12})},
 // floating pieces of molten rock
 worldheart:a=>{for(const[x,y,s,r]of[[.25,.3,.42,.3],[.62,.68,.46,-.4],[1.05,.92,.34,.6],[.78,.2,.4,-.2],[1.2,.42,.28,.3],[.55,-.24,.36,.8],[.95,-.2,.24,-.6]]){a('gem',x,y,s,s*1.25,r,'#3a2622',{d:s*.5});a('gem',x+.01,y,s*.55,s*1.32,r+.5,'#ff7a1a',{d:s*.56,g:1})}},
 // lightning
 skyfury:a=>{fan(5,(i,k)=>{const r=-.2-k*1.55,l=1.35-k*.45;a('bolt',.05,.05,.36,l,r,'#3a8ae8',{z:-i*.03,d:.05,g:.4});a('bolt',.05,.05,.2,l*.92,r,'#eafcff',{z:-i*.03,o:.03,d:.05,g:1})})},
 // a serpent curling round to bite its own tail
 ouroboros:a=>{const n=22;for(let i=0;i<n;i++){const k=i/(n-1),t=2.6-k*5.7,R=.52,x=.66+Math.cos(t)*R*1.12,y=.22+Math.sin(t)*R*1.15,w=.25*(1-k*.68);a('ball',x,y,w,w*1.25,t,i%2?'#3a9a3a':'#6fe060',{d:w,g:.15});if(i%3===0&&i>1)a('gem',x+Math.cos(t)*w*.62,y+Math.sin(t)*w*.62,.1*(1.3-k),.2*(1.3-k),t-Math.PI/2,'#f0e060',{d:.06,g:.4})}a('gem',.15,.5,.34,.4,.5,'#6fe060',{o:.05,d:.3,g:.2});a('ball',.1,.58,.08,.08,0,'#ff4030',{o:.18,d:.08,g:1});a('fang',.12,.36,.08,-.18,0,'#ffffff',{o:.12,d:.06});a('fang',.22,.34,.08,-.18,0,'#ffffff',{o:.12,d:.06})},
 // a black sun and its burning edge
 eclipse:a=>{fan(9,(i,k)=>{const r=.5-k*3.9;a('leaf',.62-Math.sin(r)*.36,.22+Math.cos(r)*.36,.2,i%2?.42:.68,r,i%2?'#ffe0a0':'#ff9a30',{z:-.04,d:.04,g:.9})});a('coin',.62,.22,.92,.92,0,'#ffb040',{d:.05,g:1});a('coin',.62,.22,.8,.8,0,'#120a14',{o:.03,d:.08});a('moon',.5,.22,.46,.62,0,'#3a2440',{o:.075,d:.02})},
 // ice crystals
 winterheart:a=>{fan(6,(i,k)=>{const r=-.2-k*1.7,l=[1.05,1.38,.95,1.22,.8,.95][i];a('gem',.05-Math.sin(r)*l*.52,.05+Math.cos(r)*l*.52,.26,l,r,i%2?'#8adcfa':'#d8f6ff',{z:-(i%2)*.06,d:.18,g:.35});a('gem',.05-Math.sin(r)*l*.5,.05+Math.cos(r)*l*.5,.1,l*.7,r,'#ffffff',{z:-(i%2)*.06,o:.07,d:.1,g:.8})})},
 // a spider's legs under a red moon
 bloodmoon:a=>{a('moon',.82,.72,.7,.95,-2.3,'#ff4a50',{z:-.06,d:.06,g:.9});a('moon',.8,.7,.4,.6,-2.3,'#ffc0b8',{z:-.02,d:.05,g:.9});for(const[x,y,X,Y]of[[.62,.75,1.32,.42],[.72,.46,1.3,-.06],[.66,.16,1.08,-.42],[.45,-.02,.66,-.6]]){const s=(p,q,P,Q,w,c)=>a('rod',(p+P)/2,(q+Q)/2,w,Math.hypot(P-p,Q-q),Math.atan2(-(P-p),Q-q),c,{d:w});s(.05,.05,x,y,.09,'#2a1218');s(x,y,X,Y,.06,'#4a1c26');a('ball',x,y,.13,.13,0,'#ff4a50',{d:.13,g:.7})}},
 // spears of sunlight and falling sand
 hourglass:a=>{fan(5,(i,k)=>{const r=-.3-k*1.45,l=1.3-k*.3;a('rod',.05-Math.sin(r)*l*.45,.05+Math.cos(r)*l*.45,.05,l*.9,r,'#c89030',{z:-i*.03,d:.05});a('gem',.05-Math.sin(r)*l,.05+Math.cos(r)*l,.17,.42,r,'#fff0a0',{z:-i*.03,d:.09,g:.9})});a('cone',.42,.44,.3,.32,Math.PI,'#ffd860',{o:.09,d:.2,g:.6});a('cone',.42,.14,.3,.32,0,'#ffd860',{o:.09,d:.2,g:.6});for(const y of[.62,-.04])a('box',.42,y,.38,.07,0,'#8a5a24',{o:.09,d:.26})},
 // a hand of fate's cards
 fatesring:a=>{fan(6,(i,k)=>{const r=-.2-k*1.65,l=.82;a('box',.05-Math.sin(r)*l,.05+Math.cos(r)*l,.37,.62,r,'#0f4a48',{z:-i*.035,d:.03});a('box',.05-Math.sin(r)*l,.05+Math.cos(r)*l,.31,.55,r,'#e8fff8',{z:-i*.035,o:.012,d:.03,g:.15});a(['gem','coin','moon'][i%3],.05-Math.sin(r)*l,.05+Math.cos(r)*l,.17,.26,r,['#3ee0c0','#ff6a80','#ffc24a'][i%3],{z:-i*.035,o:.035,d:.03,g:.7})});a('ring',.07,.05,.34,.34,0,'#3ee0c0',{o:.06,d:.4,g:.8})},
 // holy hammers, paid in gold
 tollplate:a=>{fan(4,(i,k)=>{const r=-.35-k*1.5,l=1.08-k*.22,x=.05-Math.sin(r)*l,y=.05+Math.cos(r)*l;a('rod',.05-Math.sin(r)*l/2,.05+Math.cos(r)*l/2,.07,l,r,'#7a5a34',{z:-i*.04,d:.07});a('box',x,y,.5,.26,r,'#ffc24a',{z:-i*.04,d:.2,g:.2});a('box',x,y,.13,.3,r,'#fff4c8',{z:-i*.04,d:.23,g:.7})});for(const[x,y]of[[.45,-.12],[.62,-.38],[.4,-.45]])a('coin',x,y,.18,.18,0,'#ffe07a',{o:.05,d:.05,g:.4})},
 // war banners on spikes
 grudgepost:a=>{fan(3,(i,k)=>{const r=-.45-k*.95,l=1.4-k*.25,s=Math.sin(r),c=Math.cos(r);a('rod',.05-s*l/2,.05+c*l/2,.07,l,r,'#5a3820',{z:-i*.05,d:.07});a('cone',.05-s*(l+.08),.05+c*(l+.08),.15,.3,r,'#d8d0c8',{z:-i*.05,d:.15});a('rag',.05-s*l*.9,.05+c*l*.9,.4,.72-k*.12,Math.PI,i%2?'#a83018':'#ff6a2a',{z:-i*.05,o:.03,d:.04,g:.15});a('fang',.05-s*l*.9,-.13+c*l*.9,.2,-.26,0,'#2a1410',{z:-i*.05,o:.06,d:.03})})},
 // eight drops of poison, the last one the biggest
 eighthdrop:a=>{const p=[[.1,.55,.14],[.3,.75,.17],[.55,.86,.2],[.82,.84,.23],[1.05,.66,.26],[1.16,.38,.29],[1.08,.06,.32],[.78,-.24,.48]];p.forEach(([x,y,s],i)=>{a('ball',x,y,s,s,0,'#7ad81a',{d:s,g:.4});a('cone',x,y+s*.62,s*.72,s*.9,0,'#7ad81a',{d:s*.72,g:.4});a('ball',x-s*.12,y+s*.12,s*.4,s*.4,0,'#f0ffc0',{z:s*.38,d:s*.3,g:.9});if(i<7){const q=p[i+1];a('box',(x+q[0])/2,(y+q[1])/2,.045,Math.hypot(q[0]-x,q[1]-y),Math.atan2(-(q[0]-x),q[1]-y),'#3a5a1a',{z:-.03,d:.04})}})},
 // spread arrows, feathers out
 homeward:a=>{fan(7,(i,k)=>{const r=-.15-k*1.75,l=1.22-Math.abs(k-.4)*.3,s=Math.sin(r),c=Math.cos(r),z=-i*.025;a('rod',.05-s*l*.5,.05+c*l*.5,.045,l,r,'#c89a64',{z,d:.045});for(const q of[-1,1])a('fea',.05-s*l*.66+c*q*.05,.05+c*l*.66+s*q*.05,.12,.42,r-q*.12,q>0?'#6ad8ff':'#e8faff',{z,d:.03,g:.4})})},
 // still water: ripples and a lily
 stillloop:a=>{for(const[R,c,g]of[[.4,'#bfeaff',.7],[.72,'#4ab8ff',.45],[1.05,'#2a78c8',.3]])fan(8,(i,k)=>{const t=1.25-k*2.3;a('box',.12+Math.cos(t)*R,.15+Math.sin(t)*R,.09,R*.33,t,c,{d:.06,g,z:-R*.05})});fan(5,(i,k)=>a('leaf',.12,.1,.17,.36,-.2-k*1.6+.5,'#ffd8f0',{z:-i*.01,o:.05,d:.04,g:.4}));a('ball',.12,.14,.1,.1,0,'#ffe070',{o:.1,g:.8,d:.1})},
 // raven feathers with a ghost bell hung in them
 sexton:a=>{fan(6,(i,k)=>{const r=-.4-k*1.4,l=1.32-k*.45;a('fea',.05,.12,.2,l,r,i%2?'#23262e':'#343a46',{z:-i*.025,d:.04})});for(const[x,y,s]of[[.98,.74,.26],[.98,.1,.21],[.55,-.32,.17]]){a('cone',x,y,s,s*1.05,0,'#c8a040',{o:.09,d:s});a('ball',x,y-s*.55,s*.42,s*.42,0,'#8affb0',{o:.09,d:s*.42,g:1});a('leaf',x,y+s*.5,s*.6,s*1.3,.3,'#8affb0',{o:.05,d:.03,g:.8})}},
 // broken mirror and a silver moon
 mirrormoon:a=>{a('moon',.52,.3,1,1.3,.3,'#a8c8ff',{z:-.05,d:.07,g:.5});for(const[x,y,w,l,r]of[[.55,.55,.26,.5,-.5],[.86,.72,.22,.42,.4],[.98,.3,.3,.5,-1],[.68,.12,.26,.42,.7],[.92,-.14,.2,.36,.2],[.56,-.3,.2,.34,-.6],[1.22,.55,.14,.28,.1]]){a('gem',x,y,w*1.2,l*1.15,r,'#6a7aa8',{d:.05});a('gem',x,y,w,l,r,'#f4f8ff',{o:.02,d:.05,g:.45})}},
 // one side is the wolf, the other the bear
 twoskin:(a,side)=>{const w=side>0,A=w?'#8a94a8':'#7a4a28',B=w?'#c8d0e0':'#a86a3a',C=w?'#e8f4ff':'#ffb060';fan(6,(i,k)=>{const r=-.35-k*1.5,l=(w?1.25:1.02)-k*.3;a('rag',.05,.08,w?.27:.4,l,r,i%2?A:B,{z:-i*.03,d:w?.05:.1})});fan(4,(i,k)=>{const r=-.45-k*1.2,l=(w?1.05:.85)-k*.2;a('fang',.05-Math.sin(r)*l,.08+Math.cos(r)*l,w?.1:.16,w?.42:.36,r,C,{z:-i*.03,o:.06,d:.08,g:.35})});a('ball',.1,.1,.22,.22,0,'#ff9a4a',{o:.07,g:.8,d:.14})},
 // a jade dragon's wings
 cloudrobe:a=>{const mem=ext([[0,.05],[.3,.72],[.62,1.02],[1.42,.92],[1.16,.55],[1.3,.2],[.98,.16],[1,-.2],[.72,-.06],[.58,-.42],[.36,-.12],[.05,-.3]]);a(mem,0,0,1,1,0,'#1f7a6c',{d:.035});for(const[x,y]of[[1.42,.92],[1.3,.2],[1,-.2],[.58,-.42]]){const X=x-.62,Y=y-1.02;a('box',.62+X/2,1.02+Y/2,.06,Math.hypot(X,Y),Math.atan2(-X,Y),'#7af0d8',{d:.07,g:.35});a('fang',x,y,.1,-.2,0,'#f0e0a0',{d:.07})}
  a('rod',.31,.52,.13,1.12,-.6,'#2a9a88',{d:.13});for(let i=0;i<5;i++)a('cone',.1+i*.12,.22+i*.18,.1,.2,.75,'#e8c050',{d:.09});a('fang',.62,1.02,.16,.4,.1,'#f0e0a0',{d:.11});for(const[x,y]of[[.45,.4],[.72,.62],[.7,.25],[1,.55]])a('gem',x,y,.13,.16,0,'#3cc8b0',{o:.012,d:.03,g:.4})},
 // storm clouds with lightning under them
 thunderclaw:a=>{for(const[x,y,s,c]of[[.3,.42,.46,'#4a5a88'],[.62,.62,.58,'#5e70a4'],[.98,.6,.5,'#4a5a88'],[1.24,.44,.34,'#6e82b8'],[.8,.38,.5,'#3a486e'],[.48,.3,.4,'#3a486e']])a('ball',x,y,s,s*.8,0,c,{d:s*.7});for(const[x,y,s]of[[.58,.86,.3],[.9,.84,.26]])a('ball',x,y,s,s*.7,0,'#a8b8e0',{d:s*.7});
  for(const[x,y,l,r]of[[.36,.2,.62,2.9],[.68,.2,.95,3.2],[1.02,.32,.72,3.5]]){a('bolt',x,y,.3,l,r,'#5aa8ff',{d:.05,g:.8});a('bolt',x,y,.16,l*.94,r,'#fffbd0',{o:.02,d:.05,g:1})}},
 // the same feather again and again, each one fainter and further away
 longecho:a=>{for(const[k,c,g,z]of[[1,'#7a4ad0',.1,0],[1.22,'#a27ae8',.35,-.05],[1.44,'#d4bcff',.6,-.1]])fan(4,(i,q)=>{const r=-.45-q*1.35,l=.62*k,f=.5*k-.26;a('fea',.06-Math.sin(r)*f,.08+Math.cos(r)*f,.2,l*.62,r,c,{z:z-i*.01,d:.045,g})});a('gem',.08,.08,.18,.3,-.6,'#e8d8ff',{o:.05,d:.1,g:.7})},
 // a peacock, because of course
 gleam:a=>{fan(8,(i,k)=>{const r=.05-k*2,l=1.36-Math.abs(k-.35)*.35,x=.05-Math.sin(r)*l*.84,y=.05+Math.cos(r)*l*.84,z=-i*.02;a('fea',.05,.05,.25,l,r,i%2?'#1f9a80':'#2ac0a0',{z,d:.04,g:.15});a('gem',x,y,.24,.36,r,'#ffd45a',{z,o:.03,d:.05,g:.6});a('gem',x,y,.15,.24,r,'#2a4ad8',{z,o:.05,d:.05,g:.4});a('gem',x,y,.06,.1,r,'#ffffff',{z,o:.075,d:.05,g:1})});a('gem',.08,.05,.3,.36,0,'#ffd45a',{o:.1,d:.18,g:.7})}};

// how each one moves: [speed, how far it swings]
const MV={cloudrobe:[1.7,.28],thunderclaw:[1,.07],longecho:[1.3,.16],plaguejar:[21,.1],nightfang:[2.4,.3],ouroboros:[1.3,.12],worldheart:[1.1,.1],starsoul:[1,.08],kingsguard:[1.1,.07],ironheart:[1.1,.08],tollplate:[1.1,.08],eclipse:[.9,.08],gravecaller:[1.6,.24],voidmantle:[1.5,.24],dawnbreaker:[1.9,.24],huntersveil:[1.9,.24],sexton:[1.9,.24]};
export const WING_IDS=Object.keys(D);
const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.08,flatShading:true,side:THREE.DoubleSide});
mat.onBeforeCompile=s=>{s.vertexShader='attribute float aG;varying float vG;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvG=aG;');s.fragmentShader='varying float vG;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vColor.rgb*(.1+vG*.75);')};
mat.customProgramCacheKey=()=>'relwing';

const made=new Map(),C=new THREE.Color(),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler();
function side(id,s){const key=id+s;let g=made.get(key);if(g)return g;const list=[];
 D[id]((shape,x,y,sx,sy,rz,col,o={})=>{const geo=(typeof shape==='string'?G[shape]:shape).clone();M.compose(new THREE.Vector3(x,y,o.z||0),Q.setFromEuler(E.set(0,0,rz)),new THREE.Vector3(sx,sy,(o.d||.06)<.1?(o.d||.06)+(o.o||0)*2:Math.max(o.d,(o.o||0)*2+.05)));geo.applyMatrix4(M);
  const n=geo.attributes.position.count,c=new Float32Array(n*3),a=new Float32Array(n).fill(o.g||0);C.set(col);for(let i=0;i<n;i++){c[i*3]=C.r;c[i*3+1]=C.g;c[i*3+2]=C.b}geo.setAttribute('color',new THREE.BufferAttribute(c,3));geo.setAttribute('aG',new THREE.BufferAttribute(a,1));list.push(geo)},s);
 g=mergeGeometries(list);for(const q of list)q.dispose();if(s<0)g.scale(-1,1,1);g.computeVertexNormals();made.set(key,g);return g}

// {o: put this on the chest bone, flap(t): move them}. The shapes are kept and shared, so nothing here has to be freed.
export function relicWings(id){if(!D[id])return null;const o=new THREE.Group(),L=[],[sp,am]=MV[id]||[1.6,.18];
 for(const s of[1,-1]){const m=new THREE.Mesh(side(id,s),mat);m.position.set(s*.16,.42,-.78);m.scale.setScalar(.92);m.castShadow=true;m.frustumCulled=false;m.userData.fx=1;o.add(m);L.push([m,s])}
 const flap=t=>{const k=Math.sin(t*sp);for(const[m,s]of L){m.rotation.y=s*(.32+k*am);m.rotation.z=s*k*am*.22}};flap(0);return{o,flap}}
