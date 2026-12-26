// The Endless Tower in 3D: the guardians of both seasons, the theatre stage, every warning it puts on the floor, the trap floors and the looks it hands out.
// Figures are built once from boxes (keep() joins the still ones into one mesh per moving part) and then only posed.
export function makeTower3(C){
 const{THREE,keep,X,Z,U,TS,TAU,ring,disk,glow,halo,cube,line,shade,spot,boxM,api,pBar,sink,goalDraw}=C;
 const T=api.TW,RW=19,RH=13,PW=RW*TS,PH=RH*TS,RED='#ff2a20';
 const clamp=(v,a,b)=>v<a?a:v>b?b:v,yaw=a=>Math.PI/2-a;
 const lit=(w,h,d,c)=>new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:c,toneMapped:false}));
 const add=(to,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{m.position.set(x,y,z);m.rotation.set(rx,ry,rz);to.add(m);return m};
 const B=(to,w,h,d,c,x,y,z,rx,ry,rz)=>add(to,boxM(w,h,d,c),x,y,z,rx,ry,rz),L=(to,w,h,d,c,x,y,z,rx,ry,rz)=>add(to,lit(w,h,d,c),x,y,z,rx,ry,rz);
 const grp=(to,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);if(to)to.add(g);return g};
 const both=f=>{f(-1);f(1)};
 /* ---------- the guardians ---------- */
 const MAKE={
  door(o){const blue='#2c4a8a',dk='#1c2f5c',gold='#e8b04a',skin='#d9a066';
   both(s=>{const leg=s<0?o.legR:o.legL;B(leg,.5,.75,.55,dk,0,-.38,0);B(leg,.58,.24,.8,'#17141c',0,-.82,.1)});
   B(o.body,1.7,1.4,1.0,blue,0,1.75,0);B(o.body,1.8,.3,1.08,dk,0,1.1,0);B(o.body,.14,1.3,.05,gold,0,1.75,.52);both(s=>{for(let i=0;i<3;i++)L(o.body,.14,.14,.05,'#ffd860',s*.36,2.2-i*.38,.52);B(o.body,.55,.18,.8,gold,s*.82,2.48,0);for(let i=0;i<4;i++)B(o.body,.08,.24,.08,gold,s*(.68+i*.1),2.3,.38)});
   B(o.head,.92,.8,.82,skin,0,.4,0);L(o.head,.14,.12,.05,'#1a1208',-.2,.52,.43);L(o.head,.14,.12,.05,'#1a1208',.2,.52,.43);B(o.head,.2,.2,.18,'#c88a52',0,.36,.46);B(o.head,.62,.16,.12,'#4a3426',0,.2,.45);both(s=>B(o.head,.16,.14,.1,'#4a3426',s*.36,.26,.45));
   B(o.head,1.06,.3,.96,blue,0,.94,0);B(o.head,1.1,.14,1.0,gold,0,.8,0);B(o.head,.8,.08,.4,'#17141c',0,.78,.66);B(o.head,.24,.2,.06,gold,0,.98,.5);
   both(s=>{const arm=s<0?o.armR:o.armL;B(arm,.42,1.0,.46,blue,0,-.45,0);B(arm,.46,.16,.5,gold,0,-.92,0);B(arm,.34,.3,.34,'#f4ecd8',0,-1.14,0)});
   B(o.armR,.12,1.7,.12,gold,0,-1.0,.32);B(o.armR,.3,.22,.3,gold,0,-.1,.32);B(o.armR,.34,.12,.34,dk,0,-1.86,.32);for(let i=0;i<4;i++)B(o.armR,.16,.14,.34,'#b0203a',0,-.3-i*.07,.55+i*.24)},
  clock(o){const pur='#76428a',dk='#4a2858',skin='#e0b890',grey='#b8b0c0';
   B(o.body,1.5,.5,1.15,dk,0,.3,0);B(o.body,1.25,.55,.95,pur,0,.8,0);B(o.body,.98,.5,.78,pur,0,1.3,0);B(o.body,.9,.95,.66,'#8a5aa8',0,1.98,0);B(o.body,.16,.9,.05,'#f4ecd8',0,1.98,.35);B(o.body,.5,.2,.5,'#f4ecd8',0,2.48,.08);L(o.body,.14,.14,.05,'#ffd860',0,2.42,.36);
   B(o.head,.72,.74,.66,skin,0,.38,0);B(o.head,.82,.3,.76,grey,0,.82,-.02);B(o.head,.8,.6,.2,grey,0,.5,-.36);B(o.head,.46,.4,.46,grey,0,1.14,-.14);L(o.head,.06,.56,.06,'#e8b04a',0,1.2,-.14,0,0,1.1);
   both(s=>{B(o.head,.3,.24,.06,'#2a2028',s*.18,.46,.35);L(o.head,.22,.16,.05,'#cbefff',s*.18,.46,.37);L(o.head,.08,.07,.03,'#1a1208',s*.18,.46,.4)});B(o.head,.12,.04,.05,'#2a2028',0,.48,.36);B(o.head,.3,.06,.05,'#8a3a4a',0,.14,.34);
   both(s=>{const arm=s<0?o.armR:o.armL;B(arm,.3,.95,.34,'#8a5aa8',0,-.42,0);B(arm,.26,.26,.26,skin,0,-1.0,0)});
   B(o.armL,.9,.75,.24,'#7a3a24',.06,-1.05,.3,.3,0,0);B(o.armL,.8,.66,.16,'#f4ecd8',.06,-1.03,.34,.3,0,0);
   B(o.armR,.22,.3,.22,'#4a3426',0,-1.2,.1);B(o.armR,.5,.16,.5,'#b0203a',0,-1.42,.1)},
  chef(o){const white='#ece8e0',skin='#e0a878',red='#d04a3a';
   both(s=>{const leg=s<0?o.legR:o.legL;B(leg,.55,.6,.6,'#3a3638',0,-.3,0);B(leg,.64,.22,.86,'#17141c',0,-.68,.12)});
   B(o.body,2.0,1.3,1.4,white,0,1.55,0);B(o.body,1.7,.4,1.55,white,0,1.5,.06);B(o.body,1.5,.45,1.2,'#d8d4cc',0,.85,0);both(s=>{for(let i=0;i<3;i++)L(o.body,.13,.13,.05,'#3a3638',s*.3,2.0-i*.36,.81)});B(o.body,1.2,.22,1.0,red,0,2.28,.05);B(o.body,.3,.45,.12,red,0,2.0,.72,.2,0,0);
   B(o.head,.95,.8,.84,skin,0,.4,0);L(o.head,.13,.1,.05,'#1a1208',-.2,.52,.44);L(o.head,.13,.1,.05,'#1a1208',.2,.52,.44);B(o.head,.3,.28,.24,'#d07860',0,.36,.5);both(s=>B(o.head,.42,.14,.14,'#4a3426',s*.26,.2,.46,0,0,s*.3));
   B(o.head,.9,.4,.82,'#ffffff',0,.98,0);B(o.head,1.15,.55,1.05,'#ffffff',0,1.42,0);B(o.head,.9,.25,.8,'#ffffff',.06,1.8,0,0,0,-.08);
   both(s=>{const arm=s<0?o.armR:o.armL;B(arm,.5,.9,.54,white,0,-.4,0);B(arm,.38,.34,.38,skin,0,-1.0,0)});
   B(o.armR,.14,.5,.14,'#6a4626',0,-1.15,.28,1.57,0,0);B(o.armR,.12,.95,1.0,'#b8c0cc',0,-1.0,1.0);L(o.armR,.13,.08,1.0,'#ffffff',0,-1.46,1.0);
   B(o.armL,.1,.9,.1,'#9badb7',0,-1.3,.2,1.2,0,0);B(o.armL,.34,.16,.34,'#9badb7',0,-1.14,.62)},
  goose(o){const white='#f4f0e0',shad='#d8d4c4',org='#df7126',steel='#9badb7';
   both(s=>{const leg=s<0?o.legR:o.legL;B(leg,.2,.7,.2,org,0,-.32,0);B(leg,.55,.12,.75,org,0,-.72,.2)});
   B(o.body,1.5,1.1,1.9,white,0,1.3,-.15);B(o.body,1.2,.4,1.5,shad,0,.78,-.15);B(o.body,.9,.55,.6,white,0,1.75,-1.25,.5,0,0);B(o.body,.5,.35,.45,white,0,2.1,-1.55,.7,0,0);B(o.body,1.25,.75,.2,steel,0,1.45,.86);L(o.body,.3,.3,.06,'#ffd040',0,1.45,.98,0,0,.785);
   B(o.head,.5,1.3,.5,white,0,.35,.1,.12,0,0);B(o.head,.82,.66,.86,white,0,1.2,.3);B(o.head,.5,.26,.6,org,0,1.08,.98);B(o.head,.4,.1,.5,'#b85a18',0,.92,.92);both(s=>{L(o.head,.06,.14,.14,'#1a1208',s*.42,1.34,.46);B(o.head,.08,.07,.26,'#3a2a18',s*.43,1.46,.46,s*.0,0,0)});
   B(o.head,.92,.3,.92,steel,0,1.64,.24);B(o.head,.6,.18,.6,'#c8d4e0',0,1.86,.24);B(o.head,.14,.55,.14,'#d04a3a',0,2.2,.2);B(o.head,.16,.22,.55,'#ff5a4a',0,2.42,-.02);
   both(s=>{const arm=s<0?o.armR:o.armL;B(arm,.22,.7,1.25,white,0,-.3,-.2);B(arm,.18,.4,.8,shad,0,-.7,-.45)});
   B(o.armR,.12,.12,2.9,'#8f563b',-.24,-.5,.7);B(o.armR,.26,.26,.55,'#cbdbfc',-.24,-.5,2.35);B(o.armR,.46,.46,.12,steel,-.24,-.5,.95);
   B(o.armL,.14,1.0,.9,'#5a7ab0',.24,-.45,.05);L(o.armL,.08,.3,.3,'#f4f0e0',.34,-.45,.05,.785,0,0)},
  lord(o){const green='#2e5a3a',dk='#1c3a26',skin='#d9a066',blk='#1a1820',gold='#ffd040';
   both(s=>{const leg=s<0?o.legR:o.legL;B(leg,.42,.8,.46,blk,0,-.4,0);B(leg,.5,.2,.8,'#4a2a1a',0,-.86,.14)});
   B(o.body,1.55,1.45,1.0,green,0,1.75,0);B(o.body,1.3,.35,1.05,dk,0,1.05,0);B(o.body,.55,.95,.08,'#f4ecd8',0,2.0,.51);B(o.body,.18,.75,.06,'#d04a3a',0,1.88,.57);both(s=>B(o.body,.26,1.05,.08,dk,s*.42,1.98,.53,0,0,-s*.14));L(o.body,.9,.07,.04,gold,0,1.36,.54);L(o.body,.16,.16,.06,gold,.34,1.28,.56);
   B(o.head,.86,.8,.78,skin,0,.4,0);L(o.head,.12,.1,.05,'#1a1208',-.2,.54,.4);both(s=>B(o.head,.4,.1,.1,'#3a2a20',s*.24,.24,.42,0,0,-s*.35));B(o.head,.34,.1,.08,'#8a3a3a',0,.1,.4);
   for(let i=0;i<8;i++){const a=i*TAU/8;L(o.head,.09,.09,.05,gold,.2+Math.cos(a)*.17,.54+Math.sin(a)*.17,.43)}L(o.head,.03,.6,.03,gold,.38,.2,.42,0,0,.15);
   B(o.head,1.25,.1,1.15,blk,0,.86,0);B(o.head,.82,.95,.74,blk,0,1.4,0);B(o.head,.86,.18,.78,'#d04a3a',0,1.02,0);
   both(s=>{const arm=s<0?o.armR:o.armL;B(arm,.38,1.0,.42,green,0,-.45,0);B(arm,.42,.14,.46,'#f4ecd8',0,-.94,0);B(arm,.3,.3,.3,skin,0,-1.12,0)});
   B(o.armL,.75,.7,.65,'#c8a06a',.1,-1.5,.1);B(o.armL,.36,.24,.34,'#a8804a',.1,-1.04,.1);L(o.armL,.1,.34,.04,'#2e5a3a',.1,-1.5,.44);
   B(o.armR,.1,1.6,.1,'#3a2416',-.05,-1.5,.25);B(o.armR,.22,.22,.22,gold,-.05,-.7,.25)}
  ,
  stubbs(o){const red='#a02c3a',dk='#6a1826',gold='#e8b04a',skin='#d9a066';
   both(s=>{const leg=s<0?o.legR:o.legL;B(leg,.42,.75,.46,'#2a2028',0,-.38,0);B(leg,.5,.2,.74,'#17141c',0,-.82,.12)});
   B(o.body,1.35,1.4,.9,red,0,1.75,0);B(o.body,1.4,.28,.96,dk,0,1.12,0);B(o.body,.14,1.35,.05,gold,0,1.75,.47);both(s=>{for(let i=0;i<3;i++)L(o.body,.12,.12,.05,'#ffd860',s*.32,2.2-i*.4,.47);B(o.body,.5,.16,.7,gold,s*.68,2.48,0)});
   B(o.head,.86,.8,.76,skin,0,.4,0);L(o.head,.12,.12,.05,'#1a1208',-.2,.52,.4);L(o.head,.12,.12,.05,'#1a1208',.2,.52,.4);B(o.head,.7,.16,.12,'#a8a4b0',0,.22,.42);B(o.head,.26,.2,.18,'#c88a52',0,.36,.44);
   B(o.head,.96,.5,.86,red,0,1.04,0);B(o.head,1.0,.1,.9,gold,0,.84,0);B(o.head,1.02,.08,.5,'#17141c',0,.78,.5);
   both(s=>{const arm=s<0?o.armR:o.armL;B(arm,.34,1.0,.4,red,0,-.45,0);B(arm,.38,.14,.44,gold,0,-.92,0);B(arm,.28,.28,.28,skin,0,-1.12,0)});
   B(o.armR,.2,.34,.6,'#8a8692',0,-1.3,.3);B(o.armR,.24,.1,.64,'#55525c',0,-1.12,.3);L(o.armL,.7,.04,.42,'#ffd040',.1,-1.3,.2);L(o.armL,.66,.04,.36,'#ff8a5a',.1,-1.24,.2)},
  pirou(o){const pink='#ff8ad0',lp='#ffc8e8',skin='#f4d8c8',hair='#6a3a2a';
   both(s=>{const leg=s<0?o.legR:o.legL;B(leg,.2,1.0,.22,skin,0,-.5,0);B(leg,.26,.2,.4,'#e05aa0',0,-1.02,.06)});
   B(o.body,2.0,.16,2.0,pink,0,1.25,0);B(o.body,1.7,.16,1.7,lp,0,1.4,0,0,.785,0);B(o.body,1.3,.14,1.3,pink,0,1.53,0);B(o.body,.7,.85,.5,'#e05aa0',0,2.0,0);L(o.body,.16,.16,.06,'#ffd860',0,2.2,.27);
   B(o.head,.64,.66,.6,skin,0,.34,0);L(o.head,.1,.06,.05,'#1a1208',-.16,.44,.31);L(o.head,.1,.06,.05,'#1a1208',.16,.44,.31);B(o.head,.2,.06,.05,'#c04a6a',0,.16,.31);B(o.head,.72,.26,.68,hair,0,.74,0);B(o.head,.4,.34,.4,hair,0,1.02,-.05);L(o.head,.74,.07,.1,'#ffd860',0,.86,.3);
   both(s=>{const arm=s<0?o.armR:o.armL;B(arm,.18,1.05,.2,skin,0,-.48,0);B(arm,.3,.22,.32,pink,0,-.06,0)});
   B(o.body,.12,.8,.12,'#e8b04a',0,2.1,-.45);L(o.body,.7,.22,.1,'#ffd040',0,2.55,-.45)},
  gus(o){const blue='#3a5a8a',dk='#24385c',skin='#d9a066';
   both(s=>{const leg=s<0?o.legR:o.legL;B(leg,.46,.72,.5,'#3a3038',0,-.36,0);B(leg,.54,.2,.78,'#4a2a1a',0,-.8,.12)});
   B(o.body,1.65,1.4,1.05,blue,0,1.72,0);B(o.body,1.45,.3,1.1,dk,0,1.08,0);B(o.body,.5,.8,.08,'#f4ecd8',0,2.0,.54);L(o.body,.5,.2,.08,'#d04a3a',0,2.36,.57);
   B(o.head,.9,.82,.8,skin,0,.4,0);L(o.head,.12,.1,.05,'#1a1208',-.2,.54,.42);L(o.head,.12,.1,.05,'#1a1208',.2,.54,.42);B(o.head,.6,.14,.1,'#6a4a3a',0,.22,.43);B(o.head,.96,.2,.86,'#6a4a3a',0,.9,-.04);both(s=>B(o.head,.14,.4,.6,'#6a4a3a',s*.5,.55,-.1));
   both(s=>{const arm=s<0?o.armR:o.armL;B(arm,.4,1.0,.44,blue,0,-.45,0);B(arm,.3,.3,.3,skin,0,-1.1,0)});
   B(o.armR,.12,1.3,.12,'#8f563b',0,-1.0,.35,.9,0,0);B(o.armR,.7,.1,.1,'#8f563b',0,-1.5,.95)},
  maestro(o){const blk='#1a1a2c',white='#f4ecd8',skin='#e0b890',wig='#e8e8f0';
   both(s=>{const leg=s<0?o.legR:o.legL;B(leg,.34,.95,.38,blk,0,-.48,0);B(leg,.42,.18,.72,'#0c0c14',0,-1.0,.12)});
   B(o.body,1.3,1.4,.85,blk,0,1.75,0);B(o.body,.46,1.0,.06,white,0,1.95,.45);L(o.body,.42,.14,.08,'#d04a3a',0,2.4,.48);both(s=>B(o.body,.42,1.3,.14,blk,s*.36,.8,-.45,-.18,0,0));
   B(o.head,.78,.8,.72,skin,0,.4,0);L(o.head,.11,.1,.05,'#1a1208',-.18,.5,.37);L(o.head,.11,.1,.05,'#1a1208',.18,.5,.37);both(s=>B(o.head,.34,.08,.08,wig,s*.22,.66,.39,0,0,s*.35));B(o.head,.24,.34,.26,'#c89070',0,.32,.44);
   B(o.head,1.15,.42,.9,wig,0,.96,-.04);B(o.head,.8,.3,.7,wig,0,1.3,-.1);both(s=>{B(o.head,.26,.7,.5,wig,s*.56,.6,-.1);B(o.head,.3,.24,.3,wig,s*.64,.2,-.12)});
   both(s=>{const arm=s<0?o.armR:o.armL;B(arm,.3,1.05,.34,blk,0,-.48,0);B(arm,.32,.14,.36,white,0,-.98,0);B(arm,.24,.24,.24,skin,0,-1.14,0)});
   L(o.armR,.07,.07,1.2,'#fff8e0',0,-1.2,.62)},
  director(o){const dk='#3a3440',red='#d0304a',skin='#d9a066';
   both(s=>{const leg=s<0?o.legR:o.legL;B(leg,.46,.8,.5,'#5a4a3a',0,-.4,0);B(leg,.54,.34,.8,'#17141c',0,-.86,.14)});
   B(o.body,1.7,1.45,1.05,dk,0,1.75,0);B(o.body,.8,1.0,.08,'#f4ecd8',0,1.9,.54);B(o.body,.5,1.3,.1,red,.3,1.75,.58,0,0,-.5);B(o.body,.5,.5,.22,red,0,2.45,.45,.3,0,0);
   B(o.head,.94,.84,.82,skin,0,.42,0);both(s=>{L(o.head,.34,.24,.05,'#0c0c14',s*.24,.52,.43);B(o.head,.4,.1,.08,'#3a2a20',s*.24,.72,.43,0,0,-s*.25)});B(o.head,.3,.06,.06,'#0c0c14',0,.54,.44);B(o.head,.6,.14,.1,'#663931',0,.2,.43);
   B(o.head,1.2,.24,1.05,red,.08,.95,0,0,0,-.08);B(o.head,.2,.18,.2,red,.1,1.16,0);
   both(s=>{const arm=s<0?o.armR:o.armL;B(arm,.42,1.0,.46,dk,0,-.45,0);B(arm,.3,.3,.3,skin,0,-1.12,0)});
   B(o.armR,.5,.5,.9,'#ffd040',0,-1.3,.5);B(o.armR,.8,.8,.2,'#e8b04a',0,-1.3,1.05);B(o.armL,.8,.6,.12,'#17141c',.05,-1.2,.25);L(o.armL,.8,.14,.14,'#f4ecd8',.05,-.84,.25,0,0,.12)}};
 const SHAPE={door:[2.45,1.08,.95],clock:[2.5,.68,0],chef:[2.25,1.22,.75],goose:[1.75,.86,.8],lord:[2.45,.98,1.0],stubbs:[2.45,.88,.95],pirou:[2.45,.56,1.1],gus:[2.45,1.02,.9],maestro:[2.45,.84,1.1],director:[2.45,1.08,1.05]};
 function mkGuard(k){const[headY,armX,legY]=SHAPE[k],g=grp(null),fl=grp(g),body=grp(fl),head=grp(body,0,headY,k==='goose'?.55:0),armR=grp(body,-armX,k==='goose'?1.75:2.4,0),armL=grp(body,armX,k==='goose'?1.75:2.4,0),legR=grp(fl,-.42,legY||.1,0),legL=grp(fl,.42,legY||.1,0);
  MAKE[k]({body,head,armR,armL,legR,legL});g.userData={fl,body,head,armR,armL,legR,legL,face:0,x:null,walk:0};return g}
 let last=0,dtk=0;
 function guard(Rn,e,t){const k=e.twg,o=keep('twg_'+k,()=>mkGuard(k)),u=o.userData,x=X(e.x),z=Z(e.y);
  if(u.e!==e){u.e=e;u.face=yaw(e.face);u.x=e.x;u.y=e.y}
  const moved=Math.hypot(e.x-u.x,e.y-u.y);u.x=e.x;u.y=e.y;u.walk=moved>.05?u.walk+Math.min(moved,6)*.16:u.walk*.8;
  const still=e.frz>0||e.stun>0,face=yaw(e.face),d=Math.atan2(Math.sin(face-u.face),Math.cos(face-u.face));if(!still)u.face+=d*Math.min(1,dtk*8);
  const rise=e.spawn>0?clamp(1-e.spawn/1.4,0,1):1,act=clamp(e.act/.9,0,1),swing=Math.sin(u.walk),bob=still?0:Math.sin(t*2.6)*.05;
  o.position.set(x,0,z);o.rotation.set(0,u.face,0);o.scale.setScalar(e.phase===2?1.1:1);u.fl.position.y=(rise-1)*3.2+(k==='clock'?.08+bob*2:0)+(moved>.05?Math.abs(swing)*.07:0);u.fl.scale.set(1,.7+.3*rise,1);
  u.legR.rotation.x=swing*.5;u.legL.rotation.x=-swing*.5;u.body.rotation.z=moved>.05?swing*.04:0;u.head.rotation.y=still?0:Math.sin(t*1.3)*.14;u.head.rotation.x=act*-.15+bob*.3;u.head.position.z=(k==='goose'?.55:0)+(k==='goose'&&e.move==='charge'?act*.7:0);
  const m=e.move,up=act>0?Math.sin(act*Math.PI*.85+.25):0;
  u.armR.rotation.x=-swing*.3;u.armL.rotation.x=swing*.3;u.armR.rotation.z=0;u.armL.rotation.z=0;
  if(k==='goose'){const flap=m==='feathers'||m==='honk'||e.phase===2;u.armR.rotation.z=flap?-up*1.3-(e.phase===2?.15+.12*Math.sin(t*11):0):0;u.armL.rotation.z=-u.armR.rotation.z}
  else if(m==='knock'||m==='pans'||m==='coins'||m==='shush'||m==='punch'||m==='megaphone'||m==='tickets'||m==='splinters')u.armR.rotation.x=-1.6*up;
  else if(m==='slam'||m==='stamp'||m==='cleaver'){u.armR.rotation.x=-2.8*up;if(m==='slam')u.armL.rotation.x=-2.8*up}
  else if(act>0){u.armR.rotation.x=u.armL.rotation.x=-2.4*up;u.armR.rotation.z=-.4*up;u.armL.rotation.z=.4*up}
  const open=e.tk&&e.tk.open>0;u.body.rotation.x=open?.34:0;if(open){u.head.rotation.x=.45;u.head.rotation.z=Math.sin(t*5)*.22;u.armR.rotation.x=u.armL.rotation.x=.1;u.armR.rotation.z=-.3;u.armL.rotation.z=.3}else u.head.rotation.z=0;
  if(k==='pirou'&&m==='spin'&&e.act>0&&!open)o.rotation.y=t*11;
  shade(e.x,e.y,17);glow(e.x,e.y,40,e.d.col,.3);spot(x,3,z+1.2,6.5,e.d.col,.5);
  if(e.spawn>0){ring(e.x,e.y,e.r*(1.4+e.spawn),e.d.col,.9);for(let i=0;i<10;i++){const a=i*TAU/10+t*3;cube(x+Math.cos(a)*1.6,((t*1.4+i*.13)%1)*3.4,z+Math.sin(a)*1.6,.22,e.d.col,1-e.spawn/1.4)}return}
  // the guard: a blue ring of plates going round; gone and gold while the guardian is open
  if(e.tk&&!open){ring(e.x,e.y,e.r+8,'#8fb8ff',.75,.1);for(let i=0;i<6;i++){const a=t*.9+i*TAU/6;cube(x+Math.cos(a)*(e.r+8)*U,1.15+Math.sin(t*2+i)*.12,z+Math.sin(a)*(e.r+8)*U,.2,'#8fb8ff',.85)}}
  if(open){ring(e.x,e.y,e.r+8+Math.sin(t*8)*2,'#ffd040',.95,.12);for(let i=0;i<3;i++){const a=t*5+i*2.1;cube(x+Math.cos(a)*1.0,4.4,z+Math.sin(a)*1.0,.26,'#ffe040')}}
  ring(e.x,e.y,e.r+5,e.d.col,.55,.085);
  if(e.hitT>0)halo(x,2.1,z+.6,3.4,'#ffffff',.5);
  if(e.phase===2){glow(e.x,e.y,56,'#ff3040',.16+.06*Math.sin(t*5));for(let i=0;i<5;i++){const w=(t*.9+i*.2)%1;cube(x+Math.sin(i*2.4+t)*1.1,.4+w*3,z+Math.cos(i*3.1)*1.1,.17*(1-w)+.05,'#ff5a3a',1-w)}}
  if(still)for(let i=0;i<3;i++){const a=t*6+i*2.1;cube(x+Math.cos(a)*.9,4.3,z+Math.sin(a)*.9,.2,e.frz>0?'#a8e8ff':'#ffe040')}
  if(k==='clock')for(let i=0;i<5;i++){const a=t*1.5+i*TAU/5;line(pBar,x+Math.cos(a)*1.7,1.5+Math.sin(t*2+i)*.3,z+Math.sin(a)*1.7,x+Math.cos(a+.22)*1.7,1.52+Math.sin(t*2+i)*.3,z+Math.sin(a+.22)*1.7,.34,'#f4ecd8',1)}
  if(e.mark>0)cube(x,4.5,z,.3,'#ff3a3a')}
 /* ---------- floor shapes: flat meshes of our own, so they read on light and dark floors alike ---------- */
 // All of them share one mesh with a colour and opacity per corner, so a floor full of warnings is still one draw call.
 const N=36,VMAX=14000,FP=new Float32Array(VMAX*3),FC=new Float32Array(VMAX*4),FI=new Uint16Array(VMAX*3),COL=new Map(),tint=new THREE.Color();
 let nv=0,ni=0,cr=1,cg=1,cb=1,ca=1;
 const mkFlat=()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(FP,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('color',new THREE.BufferAttribute(FC,4).setUsage(THREE.DynamicDrawUsage));g.setIndex(new THREE.BufferAttribute(FI,1).setUsage(THREE.DynamicDrawUsage));
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,fog:false}));m.frustumCulled=false;m.renderOrder=1;const w=new THREE.Group();w.add(m);w.userData.m=m;return w};
 // a band of n pieces is about to be written: false when the mesh is full
 function band(n,col,op){if(nv+n*2+2>VMAX||op<=0)return false;let c=COL.get(col);if(!c){tint.set(col);COL.set(col,c=[tint.r,tint.g,tint.b])}cr=c[0];cg=c[1];cb=c[2];ca=Math.min(1,op);for(let i=0;i<n;i++){const a=nv+i*2;FI[ni++]=a;FI[ni++]=a+1;FI[ni++]=a+2;FI[ni++]=a+1;FI[ni++]=a+3;FI[ni++]=a+2}return true}
 function vert(x,h,z){const i=nv*3,j=nv*4;FP[i]=x;FP[i+1]=h;FP[i+2]=z;FC[j]=cr;FC[j+1]=cg;FC[j+2]=cb;FC[j+3]=ca;nv++}
 function flush(){if(!nv)return;const g=keep('twflat',mkFlat).userData.m.geometry,p=g.attributes.position,c=g.attributes.color,ix=g.index;g.setDrawRange(0,ni);p.clearUpdateRanges();p.addUpdateRange(0,nv*3);p.needsUpdate=true;c.clearUpdateRanges();c.addUpdateRange(0,nv*4);c.needsUpdate=true;ix.clearUpdateRanges();ix.addUpdateRange(0,ni);ix.needsUpdate=true;nv=ni=0}
 const inX=x=>clamp(x,TS,PW-TS),inY=y=>clamp(y,TS,PH-TS);
 function sec(x,y,a,half,r0,r1,h,col,op){if(!band(N,col,op))return;for(let i=0;i<=N;i++){const q=a-half+i*2*half/N,c=Math.cos(q),s=Math.sin(q);vert(X(inX(x+c*r0)),h,Z(inY(y+s*r0)));vert(X(inX(x+c*r1)),h,Z(inY(y+s*r1)))}}
 function strip(x,y,a,len,hw,h,col,op){const c=Math.cos(a),s=Math.sin(a),n=Math.abs(c*s)<.001?1:18;if(!band(n,col,op))return;for(let i=0;i<=n;i++){const l=len*i/n,cx=x+c*l,cy=y+s*l;vert(X(inX(cx+s*hw)),h,Z(inY(cy-c*hw)));vert(X(inX(cx-s*hw)),h,Z(inY(cy+c*hw)))}}
 const seg=(x1,y1,x2,y2,w,col,op,h=.13)=>strip(x1,y1,Math.atan2(y2-y1,x2-x1),Math.hypot(x2-x1,y2-y1),w/U/2,h,col,op);
 // a circle's edge as one flat band, leaving out what is beyond the walls and what falls in the gap
 function hoop(x,y,r,gap,col,w,op,h){if(r<1||!band(N,col,op))return;const a0=gap?gap.a+gap.half:0,span=gap?TAU-gap.half*2:TAU,hw=w/U/2;for(let i=0;i<=N;i++){const a=a0+span*i/N,c=Math.cos(a),s=Math.sin(a),mx=x+c*r,my=y+s*r,out=mx<TS||mx>PW-TS||my<TS||my>PH-TS,r0=out?r:r-hw,r1=out?r:r+hw;vert(X(inX(x+c*r0)),h,Z(inY(y+s*r0)));vert(X(inX(x+c*r1)),h,Z(inY(y+s*r1)))}}
 function shape(q,t){const u=1-clamp(q.t/q.w0,0,1),on=q.t>0,flash=on?0:clamp(q.flash/.22,0,1),edge=u>.7&&Math.floor(u*24)%2?'#ffffff':'#ffd040';
  if(q.k==='wave'){if(on){hoop(q.x,q.y,10+u*16,null,q.col,.2,1,.2);if(q.gap)sec(q.x,q.y,q.gap.a,q.gap.half,18,48,.12,'#40ff80',.5);else ring(q.x,q.y,22,edge,.9,.16)}
    else{hoop(q.x,q.y,q.r,q.gap,'#ffffff',.22,1,.45);hoop(q.x,q.y,q.r-4,q.gap,q.col,.42,.9,.3);hoop(q.x,q.y,q.r+4,q.gap,q.col,.3,.7,.2)}return}
  if(!q.dmg&&q.k==='line')return;
  if(q.k==='circ'){if(on){sec(q.x,q.y,0,Math.PI,0,q.r,.11,RED,.22+.08*u);sec(q.x,q.y,0,Math.PI,0,q.r*u,.12,RED,.34);hoop(q.x,q.y,q.r,null,edge,.14,1,.14)}else{sec(q.x,q.y,0,Math.PI,0,q.r,.14,q.col,.7*flash);hoop(q.x,q.y,q.r,null,'#ffffff',.18,flash,.16)}}
  else if(q.k==='cone'){if(on){sec(q.x,q.y,q.a,q.half,0,q.r,.11,RED,.22+.08*u);sec(q.x,q.y,q.a,q.half,0,q.r*u,.12,RED,.34);sec(q.x,q.y,q.a,q.half,q.r-2,q.r,.13,edge,.95);for(const s of[-1,1]){const b=q.a+s*q.half;strip(q.x,q.y,b,q.r,.9,.13,edge,.95)}}else sec(q.x,q.y,q.a,q.half,0,q.r,.14,q.col,.7*flash)}
  else if(q.k==='line'){if(on){strip(q.x,q.y,q.a,q.len,q.hw,.11,RED,.24);strip(q.x,q.y,q.a,q.len*u,q.hw,.12,RED,.4);for(const s of[-1,1])strip(q.x+s*Math.sin(q.a)*q.hw,q.y-s*Math.cos(q.a)*q.hw,q.a,q.len,.8,.13,edge,.95)}else strip(q.x,q.y,q.a,q.len,q.hw,.14,q.col,.7*flash)}
  else if(q.k==='rect'){const x=q.x-q.w/2,y1=q.y-q.h/2,y2=q.y+q.h/2;if(on){strip(x,q.y,0,q.w,q.h/2,.11,RED,.2+.3*u);for(const[a,b,c,d]of[[x,y1,x+q.w,y1],[x,y2,x+q.w,y2],[x,y1,x,y2],[x+q.w,y1,x+q.w,y2]])seg(inX(a),inY(b),inX(c),inY(d),.14,edge,1)}else{strip(x,q.y,0,q.w,q.h/2,.14,q.col,.7*flash);if(flash>.4)for(let i=0;i<4;i++)cube(X(q.x+(i-1.5)*9),.3+(1-flash)*2,Z(q.y+(i%2?8:-8)),.35,q.fx==='curtain'?'#a02030':'#c8a06a',flash)}
    if(q.fx==='curtain'&&!on&&flash>0)for(let i=0;i<3;i++){const cx=X(q.x+(i-1)*10);line(pBar,cx,3.2*flash,Z(y1+4),cx,3.2*flash,Z(y2-4),.34,i%2?'#8a1a2c':'#b02c3c',flash)}
    if(q.fx==='door'&&!on&&flash>0){strip(x+3,q.y,0,q.w-6,q.h/2-3,.15,'#05030a',flash)}}
  else if(q.k==='ring'){if(q.gap){const a=q.gap.a+Math.PI,half=Math.PI-q.gap.half;if(on){sec(q.x,q.y,a,half,q.r0,q.r1,.11,RED,.24+.1*u);sec(q.x,q.y,a,half,q.r0,q.r0+(q.r1-q.r0)*u,.12,RED,.34);hoop(q.x,q.y,q.r0,q.gap,edge,.14,1,.14);hoop(q.x,q.y,q.r1,q.gap,edge,.14,1,.14);sec(q.x,q.y,q.gap.a,q.gap.half,q.r0,q.r1,.12,'#40ff80',.3)}else sec(q.x,q.y,a,half,q.r0,q.r1,.14,q.col,.7*flash)}
    else{const red=on?RED:q.col,op=on?.22+.2*u:.7*flash,R0=on?q.r0+(1-u)*0:q.r0;for(let y=TS+4;y<PH-TS;y+=8){const dy=y-q.y,w=Math.abs(dy)<R0?Math.sqrt(R0*R0-dy*dy):0;if(!w)strip(TS,y,0,PW-TS*2,4,.11,red,op);else{if(q.x-w>TS)strip(TS,y,0,q.x-w-TS,4,.11,red,op);if(q.x+w<PW-TS)strip(q.x+w,y,0,PW-TS-q.x-w,4,.11,red,op)}}
     if(on){disk(q.x,q.y,q.r0,'#30ff90',.3,.12);hoop(q.x,q.y,q.r0,null,'#ffffff',.2,1,.16);hoop(q.x,q.y,q.r0+(1-u)*60,null,'#80ffc0',.12,.9,.16);line(pBar,X(q.x),0,Z(q.y),X(q.x),4.5,Z(q.y),.3,'#80ffb0',.35)}}}
  if(on&&q.fx==='tomato'){const h=Math.sin(u*Math.PI)*3+(1-u)*.8+.3;cube(X(q.x),h,Z(q.y),.5,'#e83a2a');cube(X(q.x),h+.3,Z(q.y),.18,'#6abe30')}
  else if(!on&&q.fx==='jet'){for(let i=0;i<9;i++){const l=q.len*(i+.5)/9;cube(X(q.x+Math.cos(q.a)*l),.4+(1-flash)*1.2,Z(q.y+Math.sin(q.a)*l),.45*flash+.1,i%2?'#ffb040':'#ff6a1a',flash)}}
  else if(on&&q.fx==='pen'){const l=q.len*u,c=Math.cos(q.a);const x=X(q.x+c*l),z=Z(q.y),h=1.5-u*.5;line(pBar,x-c*2.1,h+.35,z,x-c*.9,h+.12,z,.5,'#c8a0ff',1);line(pBar,x-c*1.1,h+.14,z,x-c*.3,h,z,.26,'#f4ecd8',1);line(pBar,x-c*.35,h,z,x+c*.25,h-.1,z,.14,'#ffd040',1);shade(q.x+c*l,q.y,7)}
  else if(on&&q.fx==='anvil'){const h=.5+(1-u)*(1-u)*10,x=X(q.x),z=Z(q.y);line(pBar,x-.75,h+.55,z,x+.75,h+.55,z,.42,'#8a8692',1);line(pBar,x-.25,h+.2,z,x+.25,h+.2,z,.34,'#55525c',1);line(pBar,x-.55,h-.1,z,x+.55,h-.1,z,.26,'#6a6670',1)}
  else if(on&&q.fx==='egg'){const h=Math.sin(u*Math.PI)*3+(1-u)*.8+.4;cube(X(q.x),h,Z(q.y),.6,'#f4f0e0');halo(X(q.x),h,Z(q.y),1.4,'#fff0c0',.5)}
  else if(!on&&q.fx==='bolt'){let x=X(q.x),z=Z(q.y),y=9;for(let i=1;i<=6;i++){const nx=X(q.x+(i<6?((i*37)%11)-5:0)),ny=9-i*1.5;line(pBar,x,y,z,nx,ny,z,.2,'#fff090',flash);x=nx;y=ny}halo(X(q.x),.6,Z(q.y),4,'#fff8c0',flash);spot(X(q.x),2,Z(q.y),8,'#fff8c0',flash)}
  else if(on&&q.fx==='books'){const c=Math.cos(q.a),s=Math.sin(q.a),h=1+(1-u)*5;for(let i=1;i<5;i++){const l=q.len*i/5,x=inX(q.x+c*l),y=inY(q.y+s*l);line(pBar,X(x-4),h,Z(y),X(x+4),h,Z(y),.45,i%2?'#7a3a24':'#2c4a8a',1)}}
  else if(on&&q.fx==='slam'){const h=1+(1-u)*7;cube(X(q.x),h,Z(q.y),1.1,'#2c4a8a');cube(X(q.x),h+.7,Z(q.y),.6,'#e8b04a')}}
 /* ---------- the trap floors (drawn where the goal rooms are drawn) ---------- */
 const mkSaw=()=>{const g=grp(null),wheel=grp(g,0,.35,0),steel=new THREE.MeshLambertMaterial({color:'#b8c4d0'});const d=new THREE.Mesh(new THREE.CylinderGeometry(.95,.95,.16,18),steel);d.rotation.x=Math.PI/2;wheel.add(d);for(let i=0;i<10;i++){const a=i*TAU/10;B(wheel,.3,.3,.12,'#e8f0f8',Math.cos(a)*1.02,Math.sin(a)*1.02,0,0,0,a+.5)}const hub=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.3,10),new THREE.MeshLambertMaterial({color:'#8a3a2a'}));hub.rotation.x=Math.PI/2;wheel.add(hub);g.userData.wheel=wheel;return g};
 const mkLamp=()=>{const g=grp(null);B(g,.5,.18,.5,'#35343a',0,.09,0);B(g,.18,1.5,.18,'#595652',0,.9,0);B(g,.62,.1,.62,'#35343a',0,1.64,0);B(g,.62,.12,.62,'#35343a',0,2.24,0);both(a=>both(b=>B(g,.08,.56,.08,'#35343a',a*.26,1.94,b*.26)));g.userData.on=L(g,.36,.46,.36,'#ffe07a',0,1.94,0);g.userData.off=B(g,.34,.42,.34,'#5a4a2a',0,1.94,0);return g};
 const mkBell=()=>{const g=grp(null),swing=grp(g,0,2.3,0);both(s=>B(g,.2,2.4,.2,'#6a4626',s*.95,1.2,0));B(g,2.2,.2,.3,'#6a4626',0,2.45,0);B(swing,.3,.22,.3,'#a8761a',0,-.12,0);B(swing,.8,.7,.8,'#e8b04a',0,-.55,0);B(swing,1.15,.22,1.15,'#ffd060',0,-.98,0);B(swing,.24,.3,.24,'#8a6426',0,-1.2,0);g.userData.swing=swing;return g};
 const mkSlot=()=>{const g=grp(null);B(g,.55,.7,.95,'#5a4a3a',0,.55,0);L(g,.58,.14,.55,'#0c0806',0,.55,0);return g};
 goalDraw.tw_saws=(Rn,g,t)=>{g.saws.forEach((s,i)=>{seg(s.x0,s.y0,s.x1,s.y1,.3,'#2a1a1a',.85,.06);seg(s.x0,s.y0,s.x1,s.y1,.08,'#ff5a3a',.7,.1);if(g.done)return;const[x,y]=T.sawAt(s,g.t),[x2,y2]=T.sawAt(s,g.t+.05),o=keep('twsaw'+i,mkSaw);o.position.set(X(x),0,Z(y));o.rotation.y=s.y0===s.y1?0:Math.PI/2;o.userData.wheel.rotation.z=(x2+y2>x+y?-1:1)*t*11;shade(x,y,9);ring(x,y,11,'#ff3a2a',.8,.11,1);glow(x,y,24,'#ff5a3a',.25)});
  g.cr.forEach((c,i)=>{if(c.got||g.done)return;const h=1.1+Math.sin(t*3+i)*.18,x=X(c.x),z=Z(c.y);cube(x,h,z,.75,'#5fcde4');cube(x,h+.55,z,.34,'#ffffff');halo(x,h,z,2.4,'#8ff0ff',.7);ring(c.x,c.y,10,'#8ff0ff',.8);spot(x,2,z,4.5,'#8ff0ff',.6)})};
 goalDraw.tw_fall=(Rn,g,t)=>{sink((x,y)=>g.st[y*RW+x]===2&&!g.done?2:0,dtk);if(!g.done)for(let i=0;i<g.st.length;i++){if(!g.st[i])continue;const x=i%RW*TS,y=Math.floor(i/RW)*TS,blink=Math.floor(t*10)%2;
    if(g.st[i]===2){strip(x,y+TS/2,0,TS,TS/2,.105,'#030206',1);strip(x+3,y+TS/2,0,TS-6,TS/2-3,.108,'#1a0c1c',1);continue}strip(x+1,y+TS/2,0,TS-2,TS/2-1,.11,'#ff5a2a',blink?.45:.22);seg(x+3,y+4,x+9,y+8,.12,'#140c08',1,.13);seg(x+9,y+8,x+12,y+13,.12,'#140c08',1,.13);seg(x+9,y+8,x+13,y+5,.1,'#140c08',1,.13)}
  g.lamps.forEach((q,i)=>{const o=keep('twlamp'+i,mkLamp),x=X(q.x),z=Z(q.y);o.position.set(x,0,z);o.userData.on.visible=!!q.lit;o.userData.off.visible=!q.lit;ring(q.x,q.y,13,q.lit?'#ffd060':'#8a7a4a',q.lit?.9:.6+.3*Math.sin(t*4));if(q.lit){halo(x,1.94,z,2.2,'#ffd060',.8);spot(x,2.4,z,5,'#ffd060',.7)}})};
 goalDraw.tw_arrows=(Rn,g,t)=>{for(let y=2;y<=10;y++)both(s=>{const o=keep('twslot'+y+(s>0?'r':'l'),mkSlot);o.position.set(X(s>0?PW-TS*.75:TS*.75),0,Z((y+.5)*TS))});
  for(const q of g.lanes){const a=q.at,len=(q.col?PH:PW)-TS*2;if(q.t>0){const u=1-q.t/.95;if(q.col)strip(a,TS,Math.PI/2,len,6,.11,RED,.22+.3*u);else strip(TS,a,0,len,6,.11,RED,.22+.3*u);for(const s of[-6,6]){if(q.col)seg(a+s,TS,a+s,PH-TS,.12,'#ffd040',.95);else seg(TS,a+s,PW-TS,a+s,.12,'#ffd040',.95)}}
   else{const u=clamp(1-q.fly/.3,0,1);for(let k=0;k<4;k++){const s=((u*.9+k*.25)%1)*len,at=TS+(q.side?len-s:s),d=q.side?-1:1;if(q.col){line(pBar,X(a),1,Z(at-d*7),X(a),1,Z(at+d*5),.16,'#d9a066',1);cube(X(a),1,Z(at+d*6),.26,'#ffffff')}else{line(pBar,X(at-d*7),1,Z(a),X(at+d*5),1,Z(a),.16,'#d9a066',1);cube(X(at+d*6),1,Z(a),.26,'#ffffff')}}}}
  const b=g.bells[g.i];if(b&&!g.done){const o=keep('twbell',mkBell);o.position.set(X(b.x),0,Z(b.y));o.userData.swing.rotation.z=Math.sin(t*3)*.18;ring(b.x,b.y,13+Math.sin(t*5)*2,'#ffd060',.9);halo(X(b.x),1.6,Z(b.y),2.6,'#ffd060',.5);spot(X(b.x),2.4,Z(b.y),5,'#ffd060',.7)}};

 /* ---------- season two: the stage itself, built once ---------- */
 const mkStage=()=>{const g=grp(null),x0=X(TS),x1=X(PW-TS),zb=Z(TS)-.12,n=Math.round((x1-x0)/.62);
  for(let i=0;i<n;i++){const x=x0+(i+.5)*(x1-x0)/n,mid=Math.abs(i-(n-1)/2)<4;if(!mid)B(g,(x1-x0)/n+.04,3.1,i%2?.34:.2,i%2?'#9a2438':'#741a2c',x,1.55,zb);B(g,(x1-x0)/n+.04,.62,.5,i%2?'#8a1e32':'#a8283e',x,3.35-(i%2?0:.16),zb+.06);B(g,(x1-x0)/n+.04,.08,.06,'#e8b04a',x,3.0-(i%2?0:.16),zb+.33)}
  both(s=>{const x=s*(x1-x0)*4/n+(x0+x1)/2;B(g,.34,3.1,.42,'#b8303e',x-s*.1,1.55,zb+.08);B(g,.5,.14,.5,'#ffd860',x-s*.1,1.3,zb+.08);for(let i=0;i<4;i++)B(g,.34,1.5,i%2?.5:.34,i%2?'#9a2438':'#741a2c',s<0?x0+.15:x1-.15,.75,Z(TS*(1.6+i*.55)))});
  // footlights along the front edge
  for(let i=0;i<13;i++){const x=x0+.7+i*(x1-x0-1.4)/12,z=Z(PH-TS)+.28;B(g,.5,.2,.36,'#3a2a1a',x,.1,z)}
  // a painted backdrop with a paper moon between the curtains
  B(g,5.2,3.0,.08,'#1a2040',(x0+x1)/2,1.5,zb-.16);for(let i=0;i<9;i++)B(g,.09,.09,.04,'#fff0c0',(x0+x1)/2-2.2+i*.55,1.2+((i*7)%5)*.34,zb-.1);B(g,.8,.8,.04,'#f4ecd8',(x0+x1)/2+1.4,2.1,zb-.1,0,0,.785);return g};
 function stage(Rn,t){keep('twstage',mkStage);const x0=X(TS),x1=X(PW-TS),z=Z(PH-TS)+.24;for(let i=0;i<13;i++){cube(x0+.7+i*(x1-x0-1.4)/12,.26,z,.22,'#ffe27a');if(!(i%2))glow(TS+12+i*(PW-TS*2-24)/12,PH-TS-4,13,'#ffd060',.2)}
  both(s=>{const x=PW/2+s*PW*.3+Math.sin(t*.4+s)*18,y=PH*.4;glow(x,y,34,'#fff0c0',.09)})}
 const mkDummy=()=>{const g=grp(null);both(s=>B(g,.2,.6,.22,'#3a2416',s*.2,.3,0));B(g,.66,.72,.46,'#d0304a',0,.95,0);L(g,.3,.2,.06,'#f4ecd8',0,1.18,.24);B(g,.78,.74,.7,'#e8b878',0,1.7,0);L(g,.14,.18,.05,'#1a1208',-.18,1.8,.37);L(g,.14,.18,.05,'#1a1208',.18,1.8,.37);B(g,.4,.14,.06,'#663931',0,1.48,.37);B(g,.04,.34,.05,'#663931',-.2,1.5,.37);B(g,.04,.34,.05,'#663931',.2,1.5,.37);B(g,.84,.2,.76,'#8a3a1a',0,2.14,0);both(s=>{B(g,.16,.66,.18,'#d0304a',s*.45,.96,0,0,0,s*.35);B(g,.2,.2,.2,'#e8b878',s*.58,.6,0)});return g};
 const mkBox=()=>{const g=grp(null),fig=grp(g,0,.8,0);B(g,1.3,.7,1.0,'#8a4a6a',0,.35,0);B(g,1.42,.14,1.12,'#ffc8e8',0,.76,0);L(g,.2,.2,.06,'#ffd860',0,.4,.53);B(fig,.14,.5,.14,'#f4d8c8',0,.25,0);B(fig,.6,.1,.6,'#ff8ad0',0,.48,0);B(fig,.24,.34,.2,'#e05aa0',0,.68,0);B(fig,.24,.24,.22,'#f4d8c8',0,.96,0);g.userData.fig=fig;return g};
 const mkDecoy=()=>{const g=grp(null);B(g,.95,1.5,.14,'#c8a06a',0,1.0,0);B(g,.7,.62,.14,'#c8a06a',0,2.05,0);L(g,.12,.12,.04,'#1a1208',-.16,2.12,.09);L(g,.12,.12,.04,'#1a1208',.16,2.12,.09);B(g,.36,.06,.04,'#1a1208',0,1.9,.09);B(g,.14,.6,.12,'#8a6a3a',0,.2,-.2,.4,0,0);return g};
 const mkFlatWall=c=>{const g=grp(null);B(g,TW_FLAT*U,1.25,.4,c,0,.66,0);L(g,TW_FLAT*U,.1,.44,'#e8b04a',0,1.33,0);both(s=>B(g,.12,1.25,.46,'#e8b04a',s*TW_FLAT*U*.46,.66,0));B(g,.6,.5,.44,'#1a1a2c',0,.7,0);both(s=>B(g,.3,.12,.5,'#3a2416',s*TW_FLAT*U*.34,.06,0));return g};
 const mkHub=()=>{const g=grp(null);B(g,.8,1.2,.8,'#8a6a34',0,.6,0);B(g,1.0,.2,1.0,'#c89a48',0,1.25,0);L(g,.3,.24,.3,'#ffd060',0,1.45,0);return g};
 const TW_FLAT=38;
 function theatre(Rn,t){const f=Rn.twf,p=Rn.p;
  if(f.spot){const s=f.spot,r=T.N2.spotR;disk(s.x,s.y,r,'#ffe27a',.2,.1);ring(s.x,s.y,r,'#ffe27a',.9);spot(X(s.x),3.5,Z(s.y),6,'#ffe27a',.6);line(pBar,X(s.x),5.5,Z(s.y)-1.5,X(s.x),5.0,Z(s.y)-1.5,.5,'#ffe27a',1)}
  if(f.lime){const s=f.lime,r=T.P.limeR;disk(s.x,s.y,r,'#ffffff',.18,.1);ring(s.x,s.y,r,'#ffe27a',.85,.11,1);glow(s.x,s.y,r*1.6,'#fff0c0',.2)}
  if(f.fire)for(const q of f.fire){const w=(t*2+q.x)%1;cube(X(q.x),.2+w*.5,Z(q.y),.34*(1-w)+.12,w<.4?'#ffe07a':'#ff7a1a');ring(q.x,q.y,7,'#ff7a1a',.5)}
  if(f.decoy){const o=keep('twdecoy',mkDecoy);o.position.set(X(f.decoy.x),0,Z(f.decoy.y));o.rotation.y=Math.sin(t*5)*.25;ring(f.decoy.x,f.decoy.y,10,'#d9a066',.8)}
  if(f.keys)for(const k of f.keys){const x=X(k.x),z=Z(k.y),h=.8+Math.sin(t*5+k.x)*.12,a=t*4;line(pBar,x,h-.35,z,x,h+.2,z,.14,'#ffd040',1);cube(x+Math.cos(a)*.22,h+.3,z+Math.sin(a)*.22,.22,'#ffd040');cube(x-Math.cos(a)*.22,h+.3,z-Math.sin(a)*.22,.22,'#ffd040');ring(k.x,k.y,4+9*k.t/T.N2.keyT,'#ffd040',.85)}
  for(const e of Rn.ents){if(e.prop||e.spawn>0||e.hp<=0)continue;const m=e.str;if(m&&m.hp>0&&!m.dead&&e.x<m.x)line(pBar,X(e.x),1.2,Z(e.y),X(m.x),1.2,Z(m.y),.07,'#e0d6c3',.9);
   if(e.star){const x=X(e.x),z=Z(e.y),h=3.2+Math.sin(t*3)*.12;cube(x,h,z,.55,'#ffd040');for(let i=0;i<4;i++){const a=t+i*TAU/4;cube(x+Math.cos(a)*.3,h+.4,z+Math.sin(a)*.3,.18,'#ffe890')}ring(e.x,e.y,e.r+4,'#ffd040',.8,.11,1)}}
  if(f.ticket){const q=f.ticket,h=.9+Math.sin(t*4)*.15,x=X(q.x),z=Z(q.y),a=Math.sin(t*2)*.4;line(pBar,x-.45*Math.cos(a),h,z-.45*Math.sin(a),x+.45*Math.cos(a),h,z+.45*Math.sin(a),.5,'#ffd040',1);ring(q.x,q.y,11+Math.sin(t*6)*2,'#ffd040',.95);halo(x,h,z,2,'#ffd040',.6)}
  if(f.carry>0){const x=X(p.x),z=Z(p.y);line(pBar,x-.35,3.3,z,x+.35,3.3,z,.4,'#ffd040',1);halo(x,3.3,z,1.2,'#ffd040',.5)}
  if(f.box){const o=keep('twbox',mkBox);o.position.set(X(f.box.x),0,Z(f.box.y));o.userData.fig.rotation.y=t*5;ring(f.box.x,f.box.y,14+Math.sin(t*6)*2,'#ff8ad0',.95);halo(X(f.box.x),1.6,Z(f.box.y),2.4,'#ff8ad0',.5)}
  if(f.note){const q=f.note,x=X(q.x),z=Z(q.y),c=q.back?'#ffffff':'#58b0ff',h=1.1+Math.sin(t*6)*.12;cube(x-.12,h,z,1.05,c);line(pBar,x+.36,h,z,x+.36,h+2.2,z,.22,c,1);line(pBar,x+.36,h+2.1,z,x+1.15,h+1.45,z,.34,c,1);halo(x+.2,h+.9,z,3.6,c,.5);shade(q.x,q.y,11);ring(q.x,q.y,13+Math.sin(t*6)*1.5,q.back?'#ffd040':'#58b0ff',.95)}
  if(f.lights)for(const q of f.lights.a){if(q.got)continue;disk(q.x,q.y,14,'#ffe27a',.25,.11);ring(q.x,q.y,14,'#ffd040',.95);const x=X(q.x),z=Z(q.y);line(pBar,x,.2,z,x,3.6,z,.16,'#ffe890',.55);cube(x,1.5+Math.sin(t*4+q.x)*.2,z,.4,'#ffffff')}
  const g=f.dummy&&Rn.ents.find(e=>e.twg==='gus'&&e.hp>0);if(g){const q=f.dummy,o=keep('twdummy',mkDummy),x=X(q.x),z=Z(q.y);o.position.set(x,q.t>0?.5:Math.abs(Math.sin(t*5))*.12,z);o.rotation.y=yaw(Math.atan2(p.y-q.y,p.x-q.x));shade(q.x,q.y,9);ring(q.x,q.y,10,'#d0304a',.7);line(pBar,X(g.x),3.4,Z(g.y),x,2.3,z,.05,'#e0d6c3',.6)}}
 goalDraw.tw_gears=(Rn,g,t)=>{g.hubs.forEach((h,n)=>{const o=keep('twhub'+n,mkHub);o.position.set(X(h.x),0,Z(h.y));ring(h.x,h.y,h.len,'#8a6a34',.45);if(g.done)return;for(let i=0;i<h.arms;i++){const[x,y]=T.armAt(h,g.t,i);line(pBar,X(h.x),.85,Z(h.y),X(x),.85,Z(y),.38,'#c89a48',1);seg(h.x,h.y,x,y,.45,'#3a1a10',.55,.11);cube(X(x),.85,Z(y),.62,'#ff5a3a');for(const d of[.35,.65])cube(X(h.x+(x-h.x)*d),1.15,Z(h.y+(y-h.y)*d),.3,'#e8c070')}});
  g.cr.forEach((c,i)=>{if(c.got||g.done)return;const h=1.1+Math.sin(t*3+i)*.18,x=X(c.x),z=Z(c.y);cube(x,h,z,.45,'#ffd060');for(let k=0;k<6;k++){const a=t*2+k*TAU/6;cube(x+Math.cos(a)*.45,h+Math.sin(a)*.45,z,.22,'#e8b04a')}halo(x,h,z,2.2,'#ffd060',.6);ring(c.x,c.y,10,'#ffd060',.8)})};
 goalDraw.tw_lights=(Rn,g,t)=>{const c=g.st==='go'?'#6aff8a':g.st==='warn'?'#ffd040':'#ff3a2a',x=X(PW/2),z=Z(TS)+.3;cube(x,3.0,z,1.3,'#1a1014');cube(x,3.0,z+.55,.8,c);halo(x,3.0,z+.8,g.st==='stop'?6:3,c,.7);spot(x,3,z+1.5,7,c,.6);
  if(g.st==='stop'&&!g.done){strip(TS,PH/2,0,PW-TS*2,PH/2-TS,.1,'#ff2a20',.3);glow(PW/2,TS*2,60,'#ff2a20',.25)}
  const m=g.marks[g.i];if(m&&!g.done){ring(m.x,m.y,11+Math.sin(t*4)*1.5,'#8ee060',.95);seg(m.x-6,m.y-6,m.x+6,m.y+6,.13,'#ffffff',.95,.12);seg(m.x+6,m.y-6,m.x-6,m.y+6,.13,'#ffffff',.95,.12);halo(X(m.x),.8,Z(m.y),2.2,'#8ee060',.5)}
  g.marks.forEach((q,i)=>{if(i>g.i)ring(q.x,q.y,7,'#6a8a5a',.5)})};
 goalDraw.tw_flats=(Rn,g,t)=>{g.rows.forEach((q,n)=>{seg(TS,q.y,PW-TS,q.y,.12,'#2a1a14',.8,.06);if(g.done)return;for(let i=0;i<q.n;i++){const x=T.flatX(q,i,g.t),o=keep('twflats'+n+'_'+i,()=>mkFlatWall(q.col));o.position.set(X(x),0,Z(q.y));o.visible=x>TS+2&&x<PW-TS-2;shade(x,q.y,13)}});
  const m=g.marks[g.i];if(m&&!g.done){ring(m.x,m.y,13+Math.sin(t*5)*2,'#ff8ad0',.95);ring(m.x,m.y,6,'#ffffff',.8);halo(X(m.x),1,Z(m.y),2.4,'#ff8ad0',.55);spot(X(m.x),2.4,Z(m.y),4.5,'#ff8ad0',.6)}};
 const mkCrown=()=>{const g=grp(null);B(g,.6,.14,.56,'#ffd040',0,.07,0);for(const[a,b]of[[-.24,.2],[0,.22],[.24,.2],[-.24,-.2],[.24,-.2]])B(g,.12,.24,.1,'#ffd040',a,.24,b);L(g,.1,.1,.06,'#d0304a',0,.08,.3);return g};
 const mkBeret=()=>{const g=grp(null);B(g,.86,.2,.8,'#d0304a',.06,.08,0,0,0,-.1);B(g,.16,.16,.16,'#d0304a',.1,.26,0);return g};
 const mkBuddy=()=>{const g=grp(null);B(g,.34,.36,.24,'#d0304a',0,.18,0);B(g,.38,.36,.34,'#e8b878',0,.54,0);L(g,.07,.09,.03,'#1a1208',-.09,.6,.18);L(g,.07,.09,.03,'#1a1208',.09,.6,.18);B(g,.42,.1,.38,'#8a3a1a',0,.76,0);return g};
 function looks2(Rn,t,x,y,z,hg){const p=Rn.p;
  if(T.look('lantern')){const lx=x+Math.cos(t*1.5)*1.5,lz=z+Math.sin(t*1.5)*1.1,h=y+2.2+Math.sin(t*2.3)*.25;cube(lx,h,lz,.26,'#ffd860');cube(lx,h+.22,lz,.14,'#8a6a34');halo(lx,h,lz,1.6,'#ffd860',.65)}
  if(T.look('crown')){const o=keep('twcrown',mkCrown);o.position.set(x,y+2.32,z);o.rotation.y=hg.rotation.y}
  if(T.look('shade')){disk(p.x,p.y,13,'#ffd040',.3,.09);ring(p.x,p.y,13,'#ffe890',.6,.1,1)}
  if(T.look('stubs'))for(let i=0;i<3;i++){const a=t*1.4+i*TAU/3,h=y+1.3+Math.sin(t*2+i)*.2;line(pBar,x+Math.cos(a)*1.3,h,z+Math.sin(a)*1.3,x+Math.cos(a+.3)*1.3,h,z+Math.sin(a+.3)*1.3,.24,'#ff8a5a',1)}
  if(T.look('ribbon'))for(let i=0;i<10;i++){const a=t*3-i*.32;cube(x+Math.cos(a)*1.05,y+.3+i*.19,z+Math.sin(a)*1.05,.15,i%2?'#ff8ad0':'#ffc8e8')}
  if(T.look('buddy')){const o=keep('twbuddy',mkBuddy),a=hg.rotation.y;o.position.set(x+Math.cos(a)*.72,y+1.55,z-Math.sin(a)*.72);o.rotation.y=a}
  if(T.look('humming'))for(let i=0;i<3;i++){const u=(t*.6+i/3)%1,nx=x+Math.sin(i*2.4+t)*1.1,h=y+1.4+u*2,nz=z+Math.cos(i*2.4+t)*.8;cube(nx,h,nz,.2*(1-u)+.06,'#8fd0ff',1-u);line(pBar,nx+.08,h,nz,nx+.08,h+.45,nz,.05,'#cfeaff',1-u)}
  if(T.look('beret')){const o=keep('twberet',mkBeret);o.position.set(x,y+2.32,z);o.rotation.y=hg.rotation.y}
  if(T.look('mask'))for(let i=0;i<2;i++){const a=t*1.2+i*Math.PI,mx=x+Math.cos(a)*1.45,mz=z+Math.sin(a)*1.45,h=y+1.7+Math.sin(t*2+i*3)*.15;cube(mx,h,mz,.42,i?'#c8a0ff':'#f4ecd8');cube(mx-.09,h+.06,mz+.2,.09,'#1a1208');cube(mx+.09,h+.06,mz+.2,.09,'#1a1208')}
  if(T.look('footl'))for(let i=0;i<6;i++){const a=i*TAU/6+t*.6;cube(x+Math.cos(a)*1.5,.14,z+Math.sin(a)*1.5,.18,'#ffe27a')}
  if(T.look('windkey')){const a=hg.rotation.y,bx=x-Math.sin(a)*.7,bz=z-Math.cos(a)*.7,w=Math.cos(t*3)*.42;line(pBar,x-Math.sin(a)*.35,y+1.35,z-Math.cos(a)*.35,bx,y+1.35,bz,.14,'#ffd040',1);line(pBar,bx-Math.cos(a)*w,y+1.35+Math.sin(t*3)*.3,bz+Math.sin(a)*w,bx+Math.cos(a)*w,y+1.35-Math.sin(t*3)*.3,bz-Math.sin(a)*w,.3,'#ffd040',1)}}
 /* ---------- the way home, powers and looks ---------- */
 const mkHome=()=>{const g=grp(null);both(s=>B(g,.34,2.5,.5,'#8f563b',s*.82,1.25,0));B(g,2.0,.34,.56,'#d9a066',0,2.6,0);B(g,1.3,2.3,.1,'#120d0b',0,1.2,-.12);L(g,.16,.16,.1,'#ffd860',.34,1.2,-.04);return g};
 const mkCape=()=>{const g=grp(null),flap=grp(g,0,1.55,-.36);B(flap,.95,.5,.1,'#f4f0e0',0,-.22,0);B(flap,1.08,.55,.09,'#e8e4d4',0,-.7,-.04);for(let i=-2;i<=2;i++)B(flap,.2,.34,.08,'#f4f0e0',i*.23,-1.1+Math.abs(i)*.05,-.07);L(flap,.18,.14,.06,'#df7126',-.38,.06,.02);L(flap,.18,.14,.06,'#df7126',.38,.06,.02);g.userData.flap=flap;return g};
 const mkHat=()=>{const g=grp(null);B(g,.66,.26,.62,'#ffffff',0,.1,0);B(g,.86,.42,.8,'#ffffff',0,.44,0);B(g,.62,.18,.58,'#f0ece4',.05,.73,0,0,0,-.1);return g};
 function looks(Rn,t,hg){const p=Rn.p;if(!hg||!hg.visible)return;const x=hg.position.x,y=hg.position.y,z=hg.position.z;
  looks2(Rn,t,x,y,z,hg);
  if(T.look('brass')){ring(p.x,p.y,11,'#ffd860',.95,.11,1);ring(p.x,p.y,14,'#e8b04a',.5,.1,1);for(let i=0;i<4;i++){const a=t*1.6+i*TAU/4;cube(x+Math.cos(a)*1.35,.25,z+Math.sin(a)*1.35,.14,'#ffe890')}}
  if(T.look('coins')){glow(p.x,p.y,24,'#8ee060',.55);for(let i=0;i<5;i++){const w=(t*.7+i*.2)%1,a=i*2.4+t;cube(x+Math.cos(a)*.75,y+.2+w*2.4,z+Math.sin(a)*.75,.13*(1-w)+.05,'#a8ff70',1-w)}}
  if(T.look('cape')){const o=keep('twcape',mkCape);o.position.set(x,y,z);o.rotation.y=hg.rotation.y;o.userData.flap.rotation.x=.16+(Math.hypot(p.mx||0,p.my||0)>.2?.5+.12*Math.sin(t*12):.05*Math.sin(t*2))}
  if(T.look('hat')){const o=keep('twhat',mkHat);o.position.set(x,y+2.32,z);o.rotation.y=hg.rotation.y}
  if(T.look('pages'))for(let i=0;i<4;i++){const a=t*1.7+i*TAU/4,h=y+1.2+Math.sin(t*2.3+i)*.35;line(pBar,x+Math.cos(a)*1.35,h,z+Math.sin(a)*1.35,x+Math.cos(a+.24)*1.35,h+.05,z+Math.sin(a+.24)*1.35,.3,'#f4ecd8',1)}}
 function powers(Rn,t){const f=Rn.twf,p=Rn.p,x=X(p.x),z=Z(p.y);
  if(f.orbs)for(const o of f.orbs){const h=.55+Math.sin(o.t*5)*.15;cube(X(o.x),h,Z(o.y),.32,'#ff4a5a');halo(X(o.x),h,Z(o.y),.9,'#ff4a5a',.6)}
  if(f.bombs)for(const b of f.bombs){const u=clamp(b.t/.36,0,1),bx=b.x+(b.tx-b.x)*u,by=b.y+(b.ty-b.y)*u,h=.5+Math.sin(u*Math.PI)*2.4;cube(X(bx),h,Z(by),.48,'#45434c');cube(X(bx),h+.36,Z(by),.16,'#ff8a3a');halo(X(bx),h+.4,Z(by),.9,'#ff8a3a',.7)}
  if(f.echo){const u=1-clamp(f.echo.t/.55,0,1),ex=X(f.echo.x),ez=Z(f.echo.y);line(pBar,ex,0,ez,ex,1.9,ez,.8,'#8a7aff',.5);cube(ex,2.1,ez,.55,'#b0a0ff',.6);ring(f.echo.x,f.echo.y,36*u,'#8a7aff',.9)}
  if(T.has('blades'))for(let i=0;i<T.N.blades;i++){const a=f.t*3.6+i*TAU/T.N.blades,bx=p.x+Math.cos(a)*30,by=p.y+Math.sin(a)*24,s=Math.sin(a),c=Math.cos(a);line(pBar,X(bx-s*7),1.1,Z(by+c*7),X(bx+s*7),1.1,Z(by-c*7),.2,'#dfeeff',1);halo(X(bx),1.1,Z(by),1,'#a8d0ff',.5)}
  if(f.mirror)for(let i=0;i<8;i++){const a=t*2+i*TAU/8;cube(x+Math.cos(a)*1.3,1.3+Math.sin(t*4+i)*.15,z+Math.sin(a)*1.3,.17,'#dff0ff')}
  if(T.has('bubble'))ring(p.x,p.y,T.N.bubbleR,'#7af0ff',.35,.09,1)}
 function draw(Rn,t,hg){dtk=clamp(t-last,0,.05);last=t;
  const soup=Rn.twG&&Rn.twG.soup;if(soup&&soup.room===Rn.room){disk(soup.x,soup.y,20,'#e8a046',.45,.1);ring(soup.x,soup.y,20,'#ffd080',.9);for(let i=0;i<5;i++){const w=(t*.8+i*.2)%1;cube(X(soup.x+Math.sin(i*2.4)*13),.2+w,Z(soup.y+Math.cos(i*3.1)*11),.16*(1-w)+.05,'#ffe0b0',1-w)}}
  looks(Rn,t,hg);const tc=Rn.tc,f=Rn.twf;if(!tc||!f)return;
  if(tc.s===2){stage(Rn,t);theatre(Rn,t)}else if(f.lime||f.fire||f.decoy||f.ticket||f.box)theatre(Rn,t);
  for(const e of Rn.ents){if(e.twg)guard(Rn,e,t);else if(e.ghost&&e.spawn<=0){ring(e.x,e.y,e.r+4,'#a8c8ff',.7,.1,1);glow(e.x,e.y,e.r*2.6,'#8a9aff',.35)}}
  const h=Rn.room.twHome;if(h){const o=keep('twhome',mkHome);o.position.set(X(h.x),0,Z(h.y)-.4);ring(h.x,h.y,11+Math.sin(t*3),'#8fe0ff',.9);glow(h.x,h.y,30,'#8fe0ff',.35)}
  for(const q of f.tg)shape(q,t);
  if(!f.done&&T.rule('well')){const cx=PW/2,cy=PH/2;disk(cx,cy,9,'#05030c',.95,.12);for(let i=0;i<4;i++){const r=46-((t*22+i*11.5)%46);if(r>6)ring(cx,cy,r,'#5fcde4',.25+.5*(1-r/46),.1,1)}for(let i=0;i<14;i++){const w=(i/14+t*.55)%1,r=(1-w)*48,a=i*2.4+t*1.6+w*4;cube(X(cx+Math.cos(a)*r),.2,Z(cy+Math.sin(a)*r),.14,i%2?'#5fcde4':'#ffffff')}}
  powers(Rn,t)}
 // (the trap floors write their shapes before this runs, so the shared mesh is sent off only afterwards)
 const F=(Rn,t,hg)=>{draw(Rn,t,hg);flush()};F.looks=looks;return F}
