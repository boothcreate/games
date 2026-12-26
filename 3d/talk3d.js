// The talking relic's little face, the devil at his desk, and what a signed contract does to the hero. The rules live in ../index.html.
import * as THREE from 'three';

export function makeTalk({world,api,fx}){
const{X,Z,cube,disk,glow,halo,ring,shade}=fx;
const geo=new THREE.BoxGeometry(1,1,1),mats={};
const mat=(c,e=0)=>mats[c+e]||(mats[c+e]=new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:e,roughness:.55,metalness:.1,flatShading:true}));
const flat=c=>mats['f'+c]||(mats['f'+c]=new THREE.MeshBasicMaterial({color:c,toneMapped:false,fog:false}));
const box=(to,w,h,d,m,x,y,z,rx=0,ry=0,rz=0)=>{const q=new THREE.Mesh(geo,m);q.scale.set(w,h,d);q.position.set(x,y,z);q.rotation.set(rx,ry,rz);q.frustumCulled=false;q.userData.fx=1;to.add(q);return q};
const group=(to,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);to.add(g);return g};

/* ---------- Gleam: a gold locket with a face, floating by the hero's shoulder ---------- */
function locket(){const g=new THREE.Group(),face=group(g),gold=mat('#ffcc40',.35),rim=mat('#b8801c',.2),dark=flat('#2a1008'),white=flat('#ffffff');
 box(face,.56,.44,.16,gold,0,0,0);box(face,.44,.56,.15,gold,0,0,0);box(face,.66,.32,.08,rim,0,0,-.05);box(face,.32,.66,.08,rim,0,0,-.05);
 box(face,.16,.1,.08,rim,0,.36,0);box(face,.06,.14,.06,gold,-.1,.45,0,0,0,.5);box(face,.06,.14,.06,gold,.1,.45,0,0,0,-.5);
 const eyes=[];for(const s of[-1,1]){const e=group(face,s*.12,.07,.085);box(e,.13,.15,.02,white,0,0,0);box(e,.07,.09,.02,dark,0,-.015,.012);box(e,.025,.025,.01,white,.015,.01,.024);eyes.push(e)}
 const brows=[-1,1].map(s=>box(face,.15,.04,.04,dark,s*.12,.2,.09));
 const mouth=group(face,0,-.12,.085),hole=box(mouth,.22,.05,.02,dark,0,0,0),teeth=box(mouth,.16,.025,.01,white,0,.012,.014),lip=[-1,1].map(s=>box(mouth,.05,.05,.02,dark,s*.12,.02,0));
 g.userData={face,eyes,brows,hole,teeth,lip};return g}
let gl=null;
function speak(v,t){const G=api.gleam();if(!G.worn){if(gl&&gl.parent===v.g)gl.visible=false;return}if(!gl)gl=locket();if(gl.parent!==v.g)v.g.add(gl);gl.visible=true;
 // stay at the same side of the screen and keep facing the camera, however the hero turns
 const a=v.g.rotation.y,wx=.82,wz=.12,c=Math.cos(a),s=Math.sin(a),u=gl.userData;gl.position.set(wx*c-wz*s,1.72+Math.sin(t*2.6)*.09,wx*s+wz*c);gl.rotation.y=-a;u.face.rotation.set(-.55,Math.sin(t*1.3)*.16,Math.sin(t*1.9)*.07);gl.scale.setScalar(G.talk?1.12:1);
 const open=G.talk?.04+Math.abs(Math.sin(t*15))*.1:0;u.hole.scale.y=open||.04;u.teeth.visible=open>.07;u.teeth.position.y=open*.32;
 const m=G.lvl,blink=(t%4.3)<.12;u.eyes.forEach(e=>e.scale.y=blink?.15:m===0?.7:1);u.brows.forEach((b,i)=>{const q=i?1:-1;b.rotation.z=q*(m<0?.38:m>1?-.2:0);b.position.y=m>1?.22:m<0?.18:.19});u.lip.forEach(l=>{l.visible=!G.talk&&m!==0;l.position.y=m<0?-.03:.03})}

/* ---------- what a contract does to the hero ---------- */
function marks(v){const k=api.dvLook();let q=v.dvM;if(!k&&!q)return;
 if(!q){q=v.dvM={};const b={};v.root.traverse(o=>{if(!o.isMesh)b[o.name]=o});const head=b.head;
  if(head){q.horns=group(head);for(const s of[-1,1]){box(q.horns,.2,.26,.2,mat('#b02018',.45),s*.42,.86,.22,0,0,s*-.55);box(q.horns,.14,.24,.14,mat('#ff5a3a',.6),s*.55,1.06,.22,0,0,s*-.28);box(q.horns,.08,.18,.08,mat('#ffe0c0',.6),s*.58,1.24,.22,0,0,s*.08)}
   q.eyes=group(head);for(const s of[-1,1])box(q.eyes,.2,.12,.06,flat('#ff1008'),s*.2,.43,.55);q.glint=[-1,1].map(s=>box(q.eyes,.05,.05,.03,flat('#ffd0a0'),s*.2,.45,.59))}
  q.tail=group(v.g,0,.78,-.3);q.seg=[];let at=q.tail;const red=mat('#c8281c',.4);for(let i=0;i<5;i++){const s=group(at,0,i?.03:0,i?-.24:0),w=.19-i*.016;box(s,w,w,.3,red,0,0,-.12);q.seg.push(s);at=s}
  const tip=group(at,0,.02,-.28);box(tip,.3,.09,.16,mat('#ff5a3a',.55),0,0,-.02);box(tip,.16,.09,.16,mat('#ff5a3a',.55),0,0,-.13)}
 const has=n=>!!k&&k.includes(n)&&!v.gh;if(q.horns){q.horns.visible=has('horns');q.eyes.visible=has('eyes')}q.tail.visible=has('tail');
 if(q.tail.visible){const t=performance.now()*.001;q.seg.forEach((s,i)=>{s.rotation.x=i===0?-.35:.34;s.rotation.y=Math.sin(t*3.2-i*.7)*(.18+i*.07)})}}
// burning footprints, where the hero has been
function prints(Rn,t){const k=api.dvLook();if(!k||!k.includes('feet')||!Rn.dvFeet)return;for(const q of Rn.dvFeet){const a=1-q.t/1.6;if(a<=0)continue;disk(q.x,q.y,2.2,"#2a0c04",.6*a,.05);disk(q.x,q.y,1.3,"#ff7a10",.8*a,.06);glow(q.x,q.y,6,"#ff6a1a",.3*a);
  for(let i=0;i<4;i++){const u=(t*2.2+i*.27+q.x*.07)%1;cube(X(q.x)+(i-1.5)*.11,.12+u*.95*a,Z(q.y)+Math.sin(i*2+q.x)*.08,(.27-u*.2)*a,u<.3?"#fff0a0":u<.65?"#ffa020":"#e02808")}}}

/* ---------- Mister Inkwell and his desk ---------- */
function makeDevil(){const g=new THREE.Group(),wood=mat('#8a5432',.12),dk=mat('#4c2c1c',.08),suit=mat('#241e34',.12),shirt=mat('#f4efe0',.3),red=mat('#d03428',.3),redD=mat('#8c1c16',.2),ivory=mat('#f0e2c4',.3),gold=mat('#ffcc40',.4),ink=flat('#1a0a0a'),man=group(g,0,0,-.55);
 // the chair, then the devil
 box(man,1.2,1.7,.18,mat('#6a1a22',.15),0,1.2,-.45);for(const s of[-1,1])box(man,.16,.16,.16,gold,s*.56,2.12,-.45);
 const body=group(man);box(body,.86,.8,.5,suit,0,1.24,0);box(body,.34,.62,.04,shirt,0,1.3,.26);for(const s of[-1,1]){box(body,.14,.6,.05,suit,s*.19,1.36,.28,0,0,s*.28);box(body,.17,.13,.07,red,s*.11,1.66,.3,0,0,s*.3)}box(body,.09,.09,.09,redD,0,1.66,.31);
 box(body,.06,.06,.04,gold,0,1.42,.29);box(body,.06,.06,.04,gold,0,1.24,.29);box(body,.16,.09,.03,red,.27,1.45,.27);
 const head=group(body,0,2.08,0);box(head,.76,.66,.62,red,0,0,0);box(head,.46,.2,.5,redD,0,-.4,.02);box(head,.12,.2,.1,ink,0,-.5,.27);
 for(const s of[-1,1]){box(head,.14,.14,.1,redD,s*.44,.02,0,0,0,.78);box(head,.14,.26,.14,ivory,s*.3,.42,.04,0,0,s*-.42);box(head,.09,.22,.09,ivory,s*.4,.63,.04,0,0,s*-.1);box(head,.14,.09,.03,flat('#ffe23a'),s*.17,.08,.32);box(head,.045,.08,.02,ink,s*.15,.08,.34);box(head,.2,.05,.05,ink,s*.18,.2,.33,0,0,s*.2)}
 box(head,.1,.16,.12,redD,0,-.04,.34);box(head,.36,.07,.03,ink,0,-.19,.32);box(head,.28,.035,.02,flat('#ffffff'),0,-.175,.34);for(const s of[-1,1])box(head,.07,.07,.03,ink,s*.2,-.16,.32);
 // a monocle and a very small top hat
 for(const[x,y,w,h]of[[.17,.185,.22,.035],[.17,-.025,.22,.035],[.065,.08,.035,.2],[.275,.08,.035,.2]])box(head,w,h,.03,gold,x,y,.36);box(head,.025,.3,.02,gold,.3,-.12,.34,0,0,.25);
 const hat=group(head,.06,.4,0);hat.rotation.z=-.16;box(hat,.5,.06,.42,suit,0,0,0);box(hat,.34,.34,.3,suit,0,.2,0);box(hat,.36,.08,.32,red,0,.08,0);
 // arms: one rests, one writes
 box(body,.2,.56,.22,suit,-.52,1.3,.1,-.55);box(body,.17,.14,.18,red,-.52,1.02,.34);
 const arm=group(body,.5,1.5,.05);box(arm,.2,.52,.22,suit,0,-.22,.1,-.6);box(arm,.17,.14,.18,red,-.04,-.48,.34);const quill=group(arm,-.08,-.44,.45);quill.rotation.set(.3,0,-.5);box(quill,.04,.4,.04,shirt,0,.2,0);box(quill,.17,.26,.02,shirt,.05,.34,0,0,0,-.25);
 const tail=group(man,.45,.9,-.1),seg=[];let at=tail;for(let i=0;i<5;i++){const s=group(at,i?.2:0,0,0);box(s,.25,.11-i*.008,.11-i*.008,red,.1,0,0);seg.push(s);at=s}box(at,.2,.26,.08,red,.28,0,0,0,0,.78);
 // the desk
 box(g,2.5,.16,1.05,wood,0,.92,.18);box(g,2.6,.05,1.12,gold,0,.83,.18);box(g,2.2,.62,.08,dk,0,.52,.62);box(g,.7,.3,.04,wood,0,.55,.67);box(g,.14,.14,.05,gold,0,.55,.7);for(const s of[-1,1])box(g,.18,.84,.9,dk,s*1.1,.42,.18);
 box(g,.76,.03,.56,shirt,.1,1.02,.24,0,-.1,0);for(let i=0;i<4;i++)box(g,.5-(i===3?.22:0),.012,.035,ink,.08-(i===3?.11:0),1.04,.08+i*.09,0,-.1,0);box(g,.14,.03,.14,red,.36,1.05,.42,0,.6,0);
 box(g,.18,.18,.18,suit,.82,1.09,.1);box(g,.1,.06,.1,gold,.82,1.2,.1);box(g,.34,.07,.26,redD,-.8,1.04,.2,0,.25,0);box(g,.34,.07,.26,suit,-.8,1.11,.2,0,-.1,0);
 const lamp=group(g,-1.05,1,-.12);box(lamp,.07,.5,.07,gold,0,.25,0);const flame=box(lamp,.14,.22,.14,flat('#ffd45a'),0,.62,0);
 g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.userData={body,head,arm,seg,flame};return g}
let dv=null;
function devil(Rn,t){const D=Rn.room.devil,on=D&&D.st!=='done';if(!on){if(dv)dv.visible=false;return}if(!dv){dv=makeDevil();world.add(dv)}dv.visible=true;dv.position.set(X(D.x),0,Z(D.y));dv.scale.setScalar(.92);
 const u=dv.userData,near=Math.hypot(Rn.p.x-D.x,Rn.p.y-D.y)<60;u.body.position.y=Math.sin(t*1.8)*.025;u.head.rotation.y=Math.max(-.5,Math.min(.5,(Rn.p.x-D.x)*.008));u.head.rotation.z=Math.sin(t*.7)*.05;
 u.arm.rotation.x=near?0:Math.sin(t*9)*.07*(Math.sin(t*.9)>0?1:0);u.arm.rotation.z=near?0:Math.sin(t*5)*.06;u.seg.forEach((s,i)=>{s.rotation.z=(i?.32:-.35)+Math.sin(t*2-i*.8)*.14});u.flame.scale.y=.22*(1+.18*Math.sin(t*13));
 shade(D.x,D.y+2,13);ring(D.x,D.y+2,21,'#ff4a2a',near?.75:.4+.15*Math.sin(t*3),.07,1);glow(D.x,D.y,38,'#ff5a30',.34);halo(X(D.x-10),1.65*.92,Z(D.y-1),1.3,'#ffc040',.5)}

return{hero(v,t){speak(v,t);marks(v)},frame(Rn,t){devil(Rn,t);prints(Rn,t)},hide(){if(dv)dv.visible=false}}}
