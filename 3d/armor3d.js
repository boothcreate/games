// 4.1 ARMOR LOOKS: what every worn piece adds to the hero (armor, offhand, ring, amulet, item stars), and the same
// pieces set out on their own for the item card and the icon atlas.
// A look is a list of small solid parts. They are plain data (tests read them without WebGL). buildGeo() then joins
// them into one geometry per material, each corner tied to one bone, so a whole outfit costs two draw calls.
// Coordinates are the hero's rest pose (arms straight out): y up, z to the front, +x is the hero's left.

export const BASES={paladin:['plate','brig'],berserker:['chain','hide'],assassin:['shade','garb'],archer:['jerk','stud'],monk:['gi','sash'],druid:['leafm','barkm'],mage:['silk','ward','myst'],necro:['shroud','bonem','lichv']};
export const DEFAULT_BASE={paladin:'plate',berserker:'hide',assassin:'garb',archer:'jerk',monk:'gi',druid:'leafm',mage:'silk',necro:'shroud'};
export const OFF_KINDS={shield:'paladin',totem:'berserker',vial:'assassin',quiver:'archer',tome:'mage',phyl:'necro',beads:'monk',idol:'druid'};

/* ---------- body sizes: how far out each class reaches (the hats, hoods and robes differ a lot) ---------- */
// sh: top of the shoulder above the arm, f: front of the chest, bk: back, hw: half width of the torso,
// hf: front of the hat or hood at brow height, hs: its half width, top: its top, amz: extra room for the pendant
export const BODY={
 paladin:{sh:.44,shr:.42,sz:.06,f:.40,bk:-.39,hw:.43,hf:.71,hs:.63,top:2.5,amz:0},
 berserker:{sh:.24,shr:.5,sz:0,f:.43,bk:-.52,hw:.45,hf:.63,hs:.55,top:2.45,amz:0},
 assassin:{sh:.40,shr:.38,sz:.05,f:.42,bk:-.45,hw:.45,hf:.64,hs:.57,top:2.3,amz:0},
 archer:{sh:.32,shr:.15,sz:.05,f:.44,bk:-.55,hw:.44,hf:.56,hs:.54,top:2.45,amz:0},
 monk:{sh:.31,shr:.14,sz:.05,f:.50,bk:-.42,hw:.42,hf:.47,hs:.47,top:2.18,amz:.02},
 druid:{sh:.38,shr:.36,sz:.04,f:.61,bk:-.63,hw:.56,hf:.78,hs:.70,top:2.5,amz:.09},
 mage:{sh:.12,shr:.12,sz:0,f:.49,bk:-.55,hw:.48,hf:.62,hs:.53,top:2.3,amz:0},
 necro:{sh:.17,shr:.17,sz:0,f:.48,bk:-.55,hw:.48,hf:.54,hs:.62,top:2.4,amz:0}};

/* ---------- colours ---------- */
// main, dark, light, accent, the body under it (for the stand on the card)
export const PAL={
 plate:['#9aa0b2','#596075','#c6cbd8','#3f5590','#70788e'],brig:['#7a4a2c','#46291a','#a06a40','#c8963c','#5a3824'],
 chain:['#8a919e','#4e5460','#b4bac6','#8c2f2a','#5a606c'],hide:['#8a6440','#4a3020','#c0a478','#9c3c28','#6a4a30'],
 shade:['#3a2c66','#1e1638','#6a52b0','#8a6ae0','#2a2048'],garb:['#5a1c38','#2a1020','#a02e58','#c44a70','#3a1628'],
 jerk:['#8a5a30','#553418','#b88450','#3f7a34','#6a4424'],stud:['#5a3a26','#33200f','#84603f','#9aa2ac','#4a3020'],
 gi:['#c86a24','#7a3810','#eee4cc','#3a2a22','#c87830'],sash:['#a8303a','#5c141c','#e0d4c0','#d8a840','#8a2830'],
 leafm:['#3c8a3a','#1f4a26','#72b848','#e8a0c0','#2c6440'],barkm:['#6e4a2c','#3c2614','#96704a','#5c8a32','#5a3c26'],
 silk:['#3c4cac','#1e2660','#7486e0','#d8ae48','#32408c'],ward:['#287c86','#123e46','#58b4b8','#d8c070','#286a74'],
 myst:['#6c34ae','#321660','#a86ae0','#e070c0','#4c2486'],
 shroud:['#43345c','#1f1830','#6c5a8c','#8ad070','#302646'],bonem:['#cfc2a2','#7a6c52','#eee4c8','#4a3826','#4a3c30'],
 lichv:['#1f4256','#0e2030','#3c7088','#5fcde4','#1a3444']};
const TINT=['#c8bfae','#5bb0f5','#f0d840','#9a7cff','#ff8a2a','#f04aa8','#3ef0d0'];
// metal trim by rarity: none, steel blue, gold, gold, bright gold, rose gold, (relics bring their own colour)
const TRIM=[null,'#8fa8c4','#c89c40','#d0a444','#e4b448','#e8b878','#e4c060'];
const shadeHex=(h,k)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(h.slice(i,i+2),16)*k))).toString(16).padStart(2,'0')).join('');

/* ---------- making parts ---------- */
// k: box (chamfered), cyl (n sides), cone, gem, ring, ball. s: size, p: middle, r: turn, t: width of the top against the bottom
function maker(out){
 // (a box's t: its top is t times as wide as its bottom, and w is the bottom)
 const A=(k,b,w,h,d,x,y,z,c,o)=>{const q={k,b,s:[w,h,d],p:[x,y,z],c};if(o){if(o.r)q.r=o.r;if(o.t!=null)q.t=o.t;if(o.g)q.g=1;if(o.n)q.n=o.n;if(o.cape)q.cape=1;if(o.local)q.l=o.local;if(o.head)q.head=1}out.push(q);return q};
 const box=(b,w,h,d,x,y,z,c,o)=>A('box',b,w,h,d,x,y,z,c,o),cyl=(b,w,h,d,x,y,z,c,o)=>A('cyl',b,w,h,d,x,y,z,c,o),cone=(b,w,h,d,x,y,z,c,o)=>A('cone',b,w,h,d,x,y,z,c,o),
  gem=(b,w,h,d,x,y,z,c,o)=>A('gem',b,w,h,d,x,y,z,c,o),ring=(b,w,h,d,x,y,z,c,o)=>A('ring',b,w,h,d,x,y,z,c,o),ball=(b,w,h,d,x,y,z,c,o)=>A('ball',b,w,h,d,x,y,z,c,o),
  both=f=>{f(1,'l');f(-1,'r')};
 return{box,cyl,cone,gem,ring,ball,both}}

/* ================= ARMOR ================= */
// One function per base. K: the colours. m: makers. D: body sizes. q: {rar, tr (trim colour), rc (rarity colour), set}
const UA=s=>s>0?'upperarm.l':'upperarm.r',LA=s=>s>0?'lowerarm.l':'lowerarm.r',UL=s=>s>0?'upperleg.l':'upperleg.r';
// a shoulder piece sits on the upper arm, lifted so it still shows when the arm hangs down
const padY=(D,s=1)=>1.11+(s>0?D.sh:D.shr);
// pieces set round a head or a body: a runs from the front (0) towards the hero's left
function arc(m,b,r,y,h,d,a0,a1,n,col,o={},cz=0){const w=r*(a1-a0)/n+.025;for(let i=0;i<n;i++){const a=a0+(a1-a0)*(i+.5)/n;m.box(b,w,h,d,Math.sin(a)*r,y,cz+Math.cos(a)*r,col,{...o,r:[0,a,0]})}}
const PI=Math.PI;
// a belt round the waist with a buckle; the buckle carries the rarity gem
// the waist sits closer than the chest: a belt cut to the widest part of a body would float like a hoop
const waist=D=>({f:Math.min(D.f,.47),b:Math.max(D.bk,-.46),w:Math.min(D.hw,.41)});
function belt(m,D,col,buckle,q,y=.60){const{box,gem}=m,W=waist(D),w=W.w*2-.04;box('hips',w,.1,.06,0,y,W.f-.005,col);box('hips',w,.1,.06,0,y,W.b+.04,col);m.both(s=>box('hips',.06,.1,W.f-W.b-.04,s*(W.w-.01),y,(W.f+W.b)/2,col));
 box('hips',.17,.15,.05,0,y,W.f+.035,buckle);if(q.rar>=2)gem('hips',.085,.11,.07,0,y,W.f+.07,q.rc,{g:q.rar>=4})}
// hanging panel with its own edge
function panel(m,b,w,h,x,y,z,col,edge,t=1,o){m.box(b,w,h,.05,x,y,z,col,{t,...o});if(edge)m.box(b,w*.98+.01,.045,.062,x,y-h/2+.015,z,edge,o)}
// a cape in three falling slats, soft between chest and hips
function cape(m,D,w,len,col,edge,rag,glow){const{box,cone}=m,z0=D.bk-.04;for(let i=0;i<3;i++){const u=i/3,h=len/3+.04,y=1.17-len*(u+1/6),z=z0-.05-.15*u,ww=w*(.86+.22*u);box('cape',ww,h,.05,0,y,z,i%2?shadeHex(col,.86):col,{cape:1,r:[.14,0,0]})}
 const yb=1.17-len,zb=z0-.05-.15*.9;if(rag){for(let i=-2;i<=2;i++)cone('cape',w*.2,.2+.07*(i&1),.05,i*w*.23,yb-.07,zb,col,{cape:1,r:[Math.PI,0,0],n:4})}else if(edge)box('cape',w*1.1,.05,.066,0,yb+.02,zb,edge,{cape:1,g:glow})}
// wide collar standing behind the head
function collar(m,D,col,edge,h=.34){const{box}=m,z=D.bk+.02;box('chest',.62,h,.07,0,1.22+h/2-.08,z,col,{t:1.28,r:[-.16,0,0]});if(edge)box('chest',.82,.045,.09,0,1.14+h,z-h*.17,edge,{r:[-.16,0,0]});m.both(s=>box('chest',.07,h*.8,.2,s*.36,1.18+h*.3,z+.1,col,{r:[0,s*.5,s*-.18]}))}

const ARMOR={
 /* ---- paladin ---- */
 plate(m,K,D,q){const{box,cyl,cone,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Dk;
  both(s=>{const y=padY(D,s),z=D.sz;box(UA(s),.36,.1,.6,s*.45,y+.02,z,M,{t:.72});box(UA(s),.2,.1,.56,s*.62,y-.07,z,Lt,{r:[0,0,s*-.35]});box(UA(s),.38,.035,.62,s*.45,y-.03,z,tr);box(UA(s),.13,.08,.42,s*.41,y+.09,z,Lt);
   box(LA(s),.2,.21,.21,s*.62,1.11,0,M);box(LA(s),.05,.23,.23,s*.54,1.11,0,tr)});
  box('chest',.56,.36,.11,0,.93,D.f-.02,M,{t:1.16});box('chest',.09,.34,.07,0,.93,D.f+.045,Lt);box('chest',.64,.05,.13,0,1.11,D.f-.025,tr);box('chest',.5,.05,.12,0,.755,D.f-.015,tr);
  box('chest',.56,.34,.09,0,.93,D.bk+.03,M,{t:1.14});box('head',.5,.1,.14,0,1.27,D.f+.06,Dk,{t:.86});box('head',.52,.035,.155,0,1.325,D.f+.062,tr);
  belt(m,D,Dk,tr,q);panel(m,'hips',.26,.27,0,.42,D.f+.01,Ac,tr,.82);both(s=>{box('hips',.2,.2,.08,s*.25,.46,D.f-.02,M,{r:[-.12,0,s*.1],t:.82});box(UL(s),.1,.24,.44,s*(D.hw-.02),.41,-.02,M,{r:[0,0,s*.14]});box(UL(s),.11,.05,.46,s*(D.hw+.005),.31,-.02,tr,{r:[0,0,s*.14]})});
  panel(m,'hips',.5,.3,0,.42,D.bk+.01,Ac,tr,.86);
  // the helm grows swept wings: three feathers a side, pointing back and up
  both(s=>{for(let i=0;i<3;i++)cone('head',.07,.56-i*.11,.17,s*(D.hs+.04+i*.015),2.04-i*.13,-.22-i*.02,i===1?tr:Lt,{r:[-1.0-i*.22,s*.12,s*-.3],n:4,head:1});box('head',.09,.17,.17,s*D.hs,1.83,.02,tr,{r:[.6,0,0],head:1})});
  box('head',.5,.07,.07,0,1.99,D.hf-.02,tr,{head:1})},
 brig(m,K,D,q){const{box,cyl,ball,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Dk,stud=q.tr||'#c8963c';
  both(s=>{const y=padY(D,s),z0=D.sz;box(UA(s),.3,.09,.56,s*.46,y,z0,M);box(UA(s),.32,.035,.58,s*.46,y-.04,z0,tr);for(const z of[-.18,0,.18])for(const x of[.39,.53])box(UA(s),.055,.045,.055,s*x,y+.06,z0+z,stud);box(LA(s),.17,.2,.2,s*.62,1.11,0,Dk);box(LA(s),.04,.21,.21,s*.57,1.11,0,stud)});
  box('chest',.5,.36,.09,0,.92,D.f-.025,M,{t:1.12});for(let r=0;r<3;r++)for(let c=0;c<4;c++)box('chest',.045,.045,.04,-.17+c*.113,.81+r*.11,D.f+.025,stud);
  box('chest',.045,.4,.03,0,.92,D.f+.03,Dk);box('chest',.54,.34,.08,0,.92,D.bk+.03,M,{t:1.12});
  belt(m,D,Dk,stud,q,.63);panel(m,'hips',.32,.44,0,.36,D.f+.015,'#e4dcc8',tr,.86);box('hips',.07,.3,.03,0,.37,D.f+.052,'#a83030');box('hips',.2,.07,.03,0,.42,D.f+.053,'#a83030');panel(m,'hips',.5,.46,0,.35,D.bk-.02,'#e4dcc8',tr,.8);
  both(s=>{box(UL(s),.1,.2,.4,s*(D.hw-.02),.43,0,M,{r:[0,0,s*.14]});for(const z of[-.12,0,.12])box(UL(s),.04,.04,.04,s*(D.hw+.04),.4,z,stud)});
  // a riveted brow band and a leather neck flap
  box('head',.78,.09,.07,0,1.99,D.hf-.03,M,{head:1});for(const x of[-.3,-.15,0,.15,.3])box('head',.045,.045,.04,x,1.99,D.hf+.015,stud,{head:1});box('head',.09,.3,.05,0,1.84,D.hf+.02,Dk,{head:1});
  box('head',.64,.36,.08,0,1.38,-.48,M,{t:.84,r:[.14,0,0],head:1});box('head',.66,.05,.1,0,1.2,-.51,tr,{r:[.14,0,0],head:1})},
 /* ---- berserker ---- */
 chain(m,K,D,q){const{box,cyl,cone,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Dk;
  // one great iron shoulder, the other arm bare
  {const y=padY(D);box(UA(1),.36,.18,.48,.48,y+.04,0,M,{t:.7});box(UA(1),.38,.05,.5,.48,y-.05,0,tr);box(UA(1),.28,.1,.42,.57,y-.11,0,Dk);if(!q.set){cone(UA(1),.11,.24,.11,.44,y+.23,.1,Lt,{n:4});cone(UA(1),.1,.2,.1,.56,y+.2,-.1,Lt,{n:4})}}
  both(s=>{box(LA(s),.2,.22,.22,s*.62,1.11,0,Dk);box(LA(s),.04,.24,.24,s*.55,1.11,0,tr);box(LA(s),.04,.24,.24,s*.69,1.11,0,tr)});
  // strap across the chest with an iron disc
  box('chest',.12,.56,.05,.02,.93,D.f+.02,'#4a2a1a',{r:[0,0,-.78]});cyl('chest',.16,.05,.16,.14,1.03,D.f+.045,tr,{r:[Math.PI/2,0,0],n:8});
  belt(m,D,'#4a2a1a',tr,q);
  // a skirt of mail, row on row
  for(let i=-3;i<=3;i++){box('hips',.11,.2+(i&1)*.05,.05,i*.12,.45-(i&1)*.025,D.f+.005-Math.abs(i)*.012,i&1?M:Dk);box('hips',.11,.2+(i&1)*.05,.05,i*.12,.45-(i&1)*.025,D.bk+.02+Math.abs(i)*.012,i&1?M:Dk);box('hips',.115,.035,.062,i*.12,.355-(i&1)*.05,D.f+.005-Math.abs(i)*.012,tr)}
  panel(m,'hips',.2,.32,0,.38,D.f+.04,Ac,tr,.8);
  // a mail hood hanging round the back of the neck
  arc(m,'head',.53,1.46,.36,.07,PI*.55,PI*1.45,7,M,{head:1});arc(m,'head',.56,1.27,.09,.09,PI*.52,PI*1.48,8,Dk,{head:1});arc(m,'head',.55,1.66,.06,.08,PI*.55,PI*1.45,7,tr,{head:1})},
 hide(m,K,D,q){const{box,cyl,cone,ball,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Dk,fur=['#d8c6a0','#b89c74',Lt];
  // a great fur mantle over both shoulders, ragged along its edge
  {const y=padY(D)+.04;both(s=>{box(UA(s),.34,.17,.56,s*.45,y,0,fur[1],{t:.8});box(UA(s),.26,.12,.46,s*.45,y+.11,0,fur[0],{t:.75});for(let i=0;i<4;i++)cone(UA(s),.15,.19,.15,s*(.6+(i%2)*.03),y-.1,-.21+i*.14,fur[i%2?0:1],{r:[0,0,Math.PI+s*.45],n:4})})}
  box('chest',.78,.2,.2,0,1.17,D.bk+.06,fur[1],{t:.86});box('chest',.66,.12,.22,0,1.27,D.bk+.08,fur[0],{t:.8});for(let i=-3;i<=3;i++)cone('chest',.15,.24-(i&1)*.06,.11,i*.115,1.0+(i&1)*.03,D.bk,fur[i&1?0:1],{r:[Math.PI-.15,0,0],n:4});
  both(s=>box('chest',.24,.16,.16,s*.24,1.16,D.f-.1,fur[0],{t:.7,r:[0,0,s*-.3]}));
  // a beast skull on the left shoulder
  {const y=padY(D)+.07;box(UA(1),.24,.17,.26,.47,y,.04,'#e4dac0',{t:.8});box(UA(1),.12,.08,.14,.47,y-.04,.22,'#d4c8a8');m.both(s=>{box(UA(1),.055,.055,.03,.47+s*.065,y+.02,.175,'#241810');cone(UA(1),.06,.2,.06,.47+s*.11,y+.14,-.03,'#e8dec4',{r:[-.3,0,s*-.7],n:4})})}
  both(s=>{box(LA(s),.2,.22,.22,s*.64,1.11,0,Dk);box(LA(s),.09,.25,.25,s*.56,1.11,0,Lt,{r:[.6,0,0]})});
  box('chest',.1,.6,.05,0,.92,D.f+.005,Dk,{r:[0,0,.72]});box('chest',.1,.6,.05,0,.92,D.f+.012,Dk,{r:[0,0,-.72]});
  for(let i=-2;i<=2;i++)cone('chest',.05,.13,.05,i*.085,1.09-Math.abs(i)*.028,D.f+.045,'#e8dec4',{r:[Math.PI-.1,0,i*.1],n:4});
  belt(m,D,Dk,tr,q);
  // ragged pelt skirt
  for(let i=-3;i<=3;i++){const h=.24+((i+7)%3)*.07;box('hips',.13,h,.05,i*.13,.58-h/2,D.f+.01-Math.abs(i)*.018,i&1?M:shadeHex(M,.78),{t:1.2});cone('hips',.1,.11,.05,i*.13,.54-h,D.f+.01-Math.abs(i)*.018,i&1?M:shadeHex(M,.78),{r:[Math.PI,0,0],n:4});box('hips',.13,.2,.05,i*.13,.45,D.bk+.01+Math.abs(i)*.02,fur[(i+3)%3],{t:1.2})}
  // fur round the helm and two braids with bone beads
  for(let i=-5;i<=5;i++){const a=i*.2;box('head',.11,.09+(i&1)*.03,.08,Math.sin(a)*.57,1.98+(i&1)*.015,Math.cos(a)*.6,fur[(i+5)%3],{r:[.2,a,(i%3-1)*.25],head:1})}
  both(s=>{for(let i=0;i<4;i++)box('head',.1,.12,.1,s*(.5+i*.012),1.72-i*.12,.33+i*.04,i===2?'#e8dec4':Lt,{r:[0,.6,s*(i&1?.25:-.25)],head:1});cone('head',.11,.14,.11,s*.55,1.22,.5,Dk,{r:[PI,0,0],n:4,head:1})})},
 /* ---- assassin ---- */
 shade(m,K,D,q){const{box,cone,gem,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Lt;
  both(s=>{const y=padY(D);box(UA(s),.3,.07,.36,s*.46,y+.01,0,Dk,{r:[0,0,s*-.2]});cone(UA(s),.14,.26,.3,s*.62,y-.01,0,Dk,{r:[0,0,s*-1.25],n:4});box(UA(s),.3,.03,.38,s*.46,y-.04,0,tr,{r:[0,0,s*-.2]});
   box(LA(s),.2,.19,.19,s*.62,1.11,0,Dk);box(LA(s),.04,.21,.21,s*.56,1.11,0,tr);box(LA(s),.04,.21,.21,s*.68,1.11,0,tr)});
  box('chest',.14,.14,.05,0,1.1,D.f+.02,tr,{r:[0,0,Math.PI/4]});gem('chest',.08,.08,.05,0,1.1,D.f+.05,Ac,{g:1});
  belt(m,D,Dk,tr,q,.62);both(s=>panel(m,'hips',.18,.38,s*.2,.38,D.f-.005,M,tr,.66));
  // long hood tip falling back
  // a crescent clasp on the front of the hood
  for(let i=0;i<5;i++){const a=-1.2+i*.6;box('head',.09,i===2?.09:.06,.06,Math.sin(a)*.17,2.09+Math.cos(a)*.09,D.hf-.08-Math.abs(a)*.04,tr,{r:[0,0,-a],head:1})}gem('head',.08,.1,.07,0,2.09,D.hf-.04,Ac,{g:1,head:1})},
 garb(m,K,D,q){const{box,cone,cyl,gem,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Lt,steel='#c4ccd8';
  {const y=padY(D);for(let i=0;i<3;i++)box(UA(1),.13,.08,.40-i*.03,.36+i*.11,y+.04-i*.035,0,i&1?Dk:M,{r:[0,0,-.25]});box(UA(1),.32,.03,.42,.46,y-.06,0,tr,{r:[0,0,-.25]})}
  box(UA(-1),.14,.07,.3,-.4,padY(D)-.04,0,Dk);
  both(s=>{box(LA(s),.22,.2,.2,s*.62,1.11,0,Dk);for(let i=0;i<3;i++)box(LA(s),.035,.22,.22,s*(.55+i*.075),1.11,0,Ac)});
  // crossed straps of knives
  both(s=>box('chest',.08,.58,.04,0,.92,D.f+.005+(s>0?.008:0),Dk,{r:[0,0,s*.68]}));
  for(let i=-1;i<=1;i++){const x=i*.13,y=.92+x*-.82;box('chest',.035,.13,.03,x+.03,y+.03,D.f+.045,steel,{r:[0,0,.68]});box('chest',.045,.055,.04,x-.02,y+.09,D.f+.047,tr,{r:[0,0,.68]})}
  belt(m,D,Ac,tr,q,.62);panel(m,'hips',.14,.42,.24,.38,D.f+.03,Ac,tr,.8);
  // split tails behind
  both(s=>{box('cape',.22,.62,.05,s*.16,.5,D.bk-.1,M,{cape:1,r:[.24,0,s*.1]});cone('cape',.2,.18,.05,s*.2,.14,D.bk-.19,M,{cape:1,r:[Math.PI,0,0],n:4})});
  // a long scarf, its end flying behind, and a head band
  box('chest',.6,.14,.14,0,1.19,D.f-.07,Ac,{t:.86});box('chest',.62,.13,.12,0,1.19,D.bk+.08,Ac);box('cape',.17,.6,.05,-.2,.92,D.bk-.13,Ac,{cape:1,r:[.3,0,-.16]});box('cape',.17,.07,.062,-.25,.62,D.bk-.22,tr,{cape:1,r:[.3,0,-.16]});
  arc(m,'head',.62,2.05,.075,.06,-.62,.62,5,Ac,{head:1});box('head',.12,.12,.05,0,2.05,.65,tr,{r:[0,0,.78],head:1});gem('head',.07,.09,.05,0,2.05,.68,q.rar?q.rc:'#ff5a8a',{g:1,head:1})},
 /* ---- archer ---- */
 jerk(m,K,D,q){const{box,cone,cyl,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Lt;
  {const y=padY(D);box(UA(1),.32,.11,.42,.46,y+.02,0,M,{t:.72});box(UA(1),.26,.08,.36,.54,y-.07,0,Lt);box(UA(1),.34,.03,.44,.46,y-.03,0,tr)}
  both(s=>{box('chest',.2,.42,.08,s*.18,.91,D.f-.02,M,{t:1.14});box('chest',.04,.42,.09,s*.085,.91,D.f-.012,tr)});
  for(let i=0;i<3;i++)box('chest',.14,.028,.03,0,.82+i*.1,D.f+.01,'#e8dcc0',{r:[0,0,i&1?.35:-.35]});
  box('chest',.54,.36,.07,0,.92,D.bk+.04,M,{t:1.12});both(s=>box('chest',.24,.12,.09,s*.2,1.15,D.f-.07,Ac,{r:[0,0,s*.42]}));
  belt(m,D,Dk,tr,q);box('hips',.16,.18,.11,-.3,.5,D.f-.02,Lt);box('hips',.17,.05,.12,-.3,.58,D.f-.015,Dk);
  for(const x of[-.3,-.1,.1,.3]){panel(m,'hips',.17,.22,x,.44,D.f-.02-Math.abs(x)*.07,M,tr,.84);panel(m,'hips',.17,.2,x,.45,D.bk+.03+Math.abs(x)*.07,M,tr,.84)}
  both(s=>{box(LA(s),.18,.19,.19,s*.62,1.11,0,M);box(LA(s),.035,.2,.2,s*.56,1.11,0,tr)});
  // a long red feather in the hat
  box('head',.06,.18,.4,D.hs-.01,2.4,-.2,'#c0402c',{r:[.7,.16,0],t:.6,head:1});cone('head',.05,.26,.16,D.hs+.03,2.58,-.41,'#e8c860',{r:[-.85,.16,0],n:4,head:1});box('head',.1,.1,.1,D.hs-.03,2.27,-.03,tr,{head:1})},
 stud(m,K,D,q){const{box,cone,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Dk,iron=q.tr||Ac;
  both(s=>{const y=padY(D);box(UA(s),.28,.1,.4,s*.45,y+.01,0,M);box(UA(s),.3,.03,.42,s*.45,y-.04,0,tr);for(const z of[-.11,0,.11])box(UA(s),.055,.055,.055,s*.46,y+.075,z,iron,{r:[.6,0,.6]});
   box(LA(s),.19,.2,.2,s*.62,1.11,0,Dk);for(const x of[.57,.66])box(LA(s),.04,.22,.22,s*x,1.11,0,iron)});
  for(let r=0;r<3;r++)for(let c=0;c<3;c++)box('chest',.05,.05,.05,-.15+c*.15,.82+r*.11,D.f+.035,iron,{r:[0,0,.78]});
  belt(m,D,Dk,iron,q);for(let i=-2;i<=2;i++){box('hips',.13,.27,.05,i*.155,.42,D.f-.005-Math.abs(i)*.02,i&1?M:Dk,{t:.9});box('hips',.05,.05,.04,i*.155,.36,D.f+.03-Math.abs(i)*.02,iron);box('hips',.13,.24,.05,i*.155,.43,D.bk+.01+Math.abs(i)*.03,i&1?M:Dk,{t:.9})}
  // iron band round the hat and a guard at the neck
  box('head',.86,.08,.07,0,2.04,D.hf-.08,Dk,{head:1});for(const x of[-.3,-.1,.1,.3])box('head',.055,.055,.05,x,2.04,D.hf-.03,iron,{head:1});
  box('chest',.5,.17,.09,0,1.18,D.f-.08,Dk,{t:.86});box('chest',.52,.04,.1,0,1.27,D.f-.085,iron)},
 /* ---- monk ---- */
 gi(m,K,D,q){const{box,cone,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Dk;
  both(s=>{const y=padY(D);box(UA(s),.24,.07,.34,s*.42,y,0,M);box(UA(s),.06,.09,.36,s*.53,y,0,Lt);box(UA(s),.25,.025,.35,s*.42,y-.045,0,tr);
   for(let i=0;i<4;i++)box(LA(s),.05,.2,.2,s*(.54+i*.065),1.11,0,i&1?shadeHex(Lt,.8):Lt)});
  both(s=>{box('chest',.12,.56,.06,s*.11,.93,D.f-.005+(s>0?.012:0),Lt,{r:[0,0,s*-.44]});box('chest',.03,.56,.07,s*.175,.945,D.f+(s>0?.014:.002),tr,{r:[0,0,s*-.44]})});
  box('chest',.52,.3,.06,0,.92,D.bk+.03,M,{t:1.14});box('chest',.2,.2,.03,0,.95,D.bk-.01,Lt,{r:[0,0,Math.PI/4]});
  belt(m,D,Ac,tr,q,.63);both(s=>{panel(m,'hips',.09,.34,s*.07-.2,.4,D.f+.03,Ac,tr,.8,{r:[0,0,s*.12]});panel(m,'hips',.28,.26,s*.17,.42,D.f-.02,M,Lt,1.2)});panel(m,'hips',.6,.28,0,.42,D.bk+.01,M,Lt,1.14);
  // a knotted head band, tails down the back
  arc(m,'head',.455,1.93,.11,.06,-PI,PI,16,Lt,{head:1});
  box('head',.11,.11,.04,0,1.93,.5,'#b83228',{r:[0,0,PI/4],head:1});both(s=>{box('head',.09,.42,.04,s*.09,1.71,-.55,Lt,{r:[.34,0,s*.22],head:1});box('head',.095,.07,.05,s*.14,1.52,-.62,tr,{r:[.34,0,s*.22],head:1})})},
 sash(m,K,D,q){const{box,cone,cyl,ball,gem,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Ac;
  // one broad sash from shoulder to hip, gold rings on the arms
  box('chest',.18,.66,.06,0,.93,D.f+.008,M,{r:[0,0,-.74]});box('chest',.03,.66,.07,.07,.86,D.f+.012,tr,{r:[0,0,-.74]});box('chest',.18,.66,.06,0,.93,D.bk+.02,M,{r:[0,0,.74]});
  {const y=padY(D);box(UA(1),.26,.14,.4,.43,y+.01,0,M,{t:.76});box(UA(1),.28,.035,.42,.43,y-.055,0,tr)}
  both(s=>{for(let i=0;i<3;i++)box(UA(s),.035,.29,.29,s*(.5+i*.06),1.11,0,i===1?Dk:tr);box(LA(s),.2,.2,.2,s*.64,1.11,0,Dk);box(LA(s),.045,.22,.22,s*.7,1.11,0,tr)});
  belt(m,D,M,tr,q,.62);box('hips',.18,.16,.13,.29,.6,D.f-.03,M);both(s=>panel(m,'cape',.15,.66,s*.11,.34,D.bk-.1,M,tr,.66,{cape:1,r:[.26,0,s*.18]}));panel(m,'hips',.15,.46,.3,.34,D.f+.02,M,tr,.62);
  // a golden circlet with a stone, and a ribbon on the top knot
  arc(m,'head',.45,1.98,.055,.05,-PI,PI,16,tr,{head:1});cone('head',.14,.2,.05,0,2.07,.46,tr,{n:4,head:1});gem('head',.07,.09,.06,0,2.01,.5,q.rar?q.rc:'#3ad0a0',{g:1,head:1});
  both(s=>box('head',.07,.34,.04,s*.1,2.22,-.62,M,{r:[.7,0,s*.5],head:1}))},
 /* ---- druid ---- */
 leafm(m,K,D,q){const{box,cone,gem,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Lt,leaf=(b,x,y,z,s,r,c,o)=>{box(b,.2*s,.045,.2*s,x,y,z,c,{r,...o});box(b,.03*s,.052,.24*s,x,y,z,shadeHex(c,1.3),{r,...o})};
  both(s=>{const y=padY(D);for(let i=0;i<6;i++)leaf(UA(s),s*(.36+(i%3)*.11),y+.05-(i%3)*.04+(i>2?-.06:0),i>2?.18:-.04-(i%3)*.06,1.05-(i%3)*.1,[.18*(i>2?1:-1),.7*s*(i%3),s*-.22],[M,Lt,shadeHex(M,.8)][i%3]);
   leaf(UA(s),s*.46,y+.12,.02,1.1,[0,s*.4,s*-.14],Lt);box(LA(s),.2,.2,.2,s*.62,1.11,0,Dk);leaf(LA(s),s*.62,1.24,0,.9,[0,.8*s,0],Lt)});
  // vine across the chest with blossoms
  box('chest',.05,.64,.05,0,.93,D.f+.015,Dk,{r:[0,0,.68]});for(const[x,y]of[[-.16,1.1],[.17,.77]]){box('chest',.12,.12,.05,x,y,D.f+.035,Ac,{r:[0,0,.78]});box('chest',.06,.06,.05,x,y,D.f+.06,'#f8e070')}
  belt(m,D,Dk,tr,q,.62);
  // skirt and cape of long leaves
  for(let i=-3;i<=3;i++){const x=i*.14;box('hips',.14,.28,.04,x,.43-(i&1)*.04,D.f-.02-Math.abs(i)*.025,i&1?M:Lt,{t:1.2,r:[-.14,0,i*.05]});cone('hips',.13,.13,.04,x,.23-(i&1)*.04,D.f+.01-Math.abs(i)*.025,i&1?M:Lt,{r:[Math.PI,0,0],n:4})}
  for(let i=0;i<9;i++){const x=((i%3)-1)*.24,y=1.08-Math.floor(i/3)*.27,z=D.bk-.05-Math.floor(i/3)*.11;box('cape',.24,.3,.045,x,y,z,[M,Dk,Lt][(i*2)%3],{cape:1,r:[.22,0,((i%3)-1)*.2]});cone('cape',.22,.13,.045,x*1.08,y-.2,z-.04,[M,Dk,Lt][(i*2)%3],{cape:1,r:[Math.PI,0,0],n:4})}
  // a crown of flowers on the hood
  for(let i=0;i<7;i++){const a=(i-3)*.4,x=Math.sin(a)*.66,z=Math.cos(a)*(D.hf+.02),y=2.14-Math.abs(i-3)*.035;box('head',.14,.14,.06,x,y,z,[Ac,'#f4f0e0',Ac,'#f8d860'][i%4],{r:[0,a,.78],head:1});box('head',.055,.055,.075,x,y,z,'#e89830',{r:[0,a,0],head:1});if(i<6){const b=a+.2;box('head',.11,.06,.05,Math.sin(b)*.65,y-.04,Math.cos(b)*(D.hf+.01),Lt,{r:[0,b,.3],head:1})}}},
 barkm(m,K,D,q){const{box,cone,cyl,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Lt,moss='#6c9a38';
  // logs on the shoulders, moss on top
  both(s=>{const y=padY(D)+.05;cyl(UA(s),.2,.46,.2,s*.48,y,0,M,{r:[Math.PI/2,0,0],n:7});cyl(UA(s),.215,.06,.215,s*.48,y,.21,tr,{r:[Math.PI/2,0,0],n:7});cyl(UA(s),.215,.06,.215,s*.48,y,-.21,tr,{r:[Math.PI/2,0,0],n:7});box(UA(s),.14,.06,.3,s*.47,y+.11,-.03,moss);if(!q.set)cone(UA(s),.07,.24,.07,s*.57,y+.19,.07,Dk,{r:[0,0,s*-.5],n:5});
   box(LA(s),.22,.23,.23,s*.64,1.11,0,M);box(LA(s),.04,.25,.25,s*.58,1.11,0,Dk)});
  // plates of bark down the front
  for(const[x,y,w,h]of[[-.17,1.03,.24,.2],[.18,1.0,.22,.22],[-.14,.81,.2,.19],[.13,.79,.24,.2]]){box('chest',w,h,.08,x,y,D.f-.01,M,{t:1.12});box('chest',.035,h*.8,.09,x+.03,y,D.f-.005,Dk)}
  box('chest',.6,.4,.1,0,.93,D.bk+.01,Dk,{t:1.1});for(let i=-1;i<=1;i++)box('chest',.12,.42,.07,i*.18,.93,D.bk-.05,M,{t:.8});
  belt(m,D,Dk,tr,q,.6);for(let i=-2;i<=2;i++){box('hips',.16,.3,.07,i*.17,.4,D.f-.01-Math.abs(i)*.04,i&1?Dk:M,{t:.82});box('hips',.14,.05,.08,i*.17,.54,D.f-.01-Math.abs(i)*.04,moss);box('hips',.16,.26,.06,i*.17,.42,D.bk+.04+Math.abs(i)*.05,i&1?M:Dk,{t:.82})}
  // a crown of sharp wood
  for(let i=-2;i<=2;i++)cone('head',.12,.38-Math.abs(i)*.07,.1,i*.21,2.3-Math.abs(i)*.06,D.hf-.22,i&1?Lt:M,{r:[.24,0,i*-.2],n:5,head:1});box('head',.9,.09,.09,0,2.1,D.hf-.08,Dk,{head:1});box('head',.12,.1,.06,0,2.1,D.hf-.02,tr,{head:1})},
 /* ---- mage ---- */
 silk(m,K,D,q){const{box,cone,gem,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Ac;
  // a short shoulder cape with a gold hem
  both(s=>{const y=padY(D)+.05;box(UA(s),.36,.12,.46,s*.43,y,0,M,{t:.72,r:[0,0,s*-.22]});box(UA(s),.38,.04,.48,s*.44,y-.07,0,tr,{r:[0,0,s*-.22]});box(LA(s),.07,.34,.34,s*.66,1.11,0,tr)});
  box('chest',.62,.18,.09,0,1.09,D.f-.05,M,{t:.86});box('chest',.64,.035,.1,0,1.0,D.f-.045,tr);box('chest',.66,.22,.09,0,1.06,D.bk+.02,M,{t:.86});box('chest',.68,.035,.1,0,.95,D.bk+.015,tr);
  belt(m,D,Dk,tr,q,.62);both(s=>panel(m,'hips',.1,.44,s*.12,.35,D.f+.035,Lt,tr,1.3));box('chest',.1,.26,.04,0,.77,D.f+.005,Lt);
  // a gold band on the hat, and a moon on a thread
  box('head',.96,.075,.08,0,2.04,D.hf-.2,tr,{head:1});box('head',.02,.24,.02,D.hs+.24,1.66,D.hf-.18,tr,{head:1});box('head',.14,.05,.05,D.hs+.24,1.52,D.hf-.18,'#fff2b0',{r:[0,0,.55],head:1,g:q.rar>=4});box('head',.05,.14,.05,D.hs+.19,1.47,D.hf-.18,'#fff2b0',{head:1,g:q.rar>=4});box('head',.11,.05,.05,D.hs+.23,1.42,D.hf-.18,'#fff2b0',{r:[0,0,-.4],head:1,g:q.rar>=4})},
 ward(m,K,D,q){const{box,cyl,gem,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Ac;
  both(s=>{const y=padY(D)+.08;box(UA(s),.32,.1,.46,s*.46,y,0,M);box(UA(s),.34,.035,.48,s*.46,y-.05,0,tr);cyl(UA(s),.19,.06,.19,s*.47,y+.08,0,Dk,{n:8});gem(UA(s),.11,.09,.11,s*.47,y+.13,0,q.rar?q.rc:'#8af0ff',{g:1});box(LA(s),.09,.36,.36,s*.62,1.11,0,tr)});
  // a warding plate on the chest and back
  for(const[z,d]of[[D.f-.015,.07],[D.bk+.03,.07]]){cyl('chest',.46,d,.46,0,.9,z,Dk,{r:[Math.PI/2,0,0],n:8});cyl('chest',.34,d,.34,0,.9,z+(z>0?.012:-.012),M,{r:[Math.PI/2,0,0],n:8})}
  gem('chest',.12,.16,.08,0,.9,D.f+.035,'#9af4ff',{g:1});belt(m,D,Dk,tr,q,.6);for(let i=-2;i<=2;i++){panel(m,'hips',.15,.32,i*.165,.4,D.f+.0-Math.abs(i)*.035,i&1?M:Dk,tr,.9);box('hips',.05,.05,.03,i*.165,.4,D.f+.035-Math.abs(i)*.035,'#9af4ff',{g:q.rar>=4,r:[0,0,.78]})}
  collar(m,D,M,tr,.3);box('head',.98,.09,.09,0,2.05,D.hf-.2,tr,{head:1});for(const x of[-.3,0,.3])gem('head',.11,.13,.08,x,2.06,D.hf-.14,'#7af0f0',{g:1,head:1})},
 myst(m,K,D,q){const{box,cone,gem,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Lt;
  both(s=>{const y=padY(D)+.07;box(UA(s),.24,.08,.36,s*.44,y,0,M);cone(UA(s),.17,.38,.3,s*.58,y+.08,0,Dk,{r:[0,0,s*-.85],n:4});cone(UA(s),.09,.24,.16,s*.65,y+.14,0,tr,{r:[0,0,s*-.85],n:4});box(LA(s),.05,.34,.34,s*.56,1.11,0,Ac);box(LA(s),.05,.38,.38,s*.66,1.11,0,Dk)});
  collar(m,D,Dk,tr,.5);box('chest',.07,.4,.04,-.1,.93,D.f+.012,Ac,{r:[0,0,-.2]});box('chest',.07,.4,.04,.1,.93,D.f+.012,Ac,{r:[0,0,.2]});gem('chest',.1,.14,.07,0,1.1,D.f+.03,'#e8a0ff',{g:1});
  belt(m,D,Ac,tr,q,.6);panel(m,'hips',.2,.46,0,.34,D.f+.035,Dk,tr,1.4);box('hips',.08,.08,.04,0,.34,D.f+.07,'#e8a0ff',{r:[0,0,.78],g:1});
  both(s=>{box('cape',.3,.8,.05,s*.24,.62,D.bk-.12,Dk,{cape:1,r:[.2,0,s*.14],t:.7});cone('cape',.3,.26,.05,s*.31,.11,D.bk-.21,Dk,{cape:1,r:[Math.PI,0,s*-.1],n:4});for(const[x,y]of[[.2,.86],[.32,.58],[.22,.36]])box('cape',.05,.05,.03,s*x,y,D.bk-.15-(1-y)*.1,'#f0d0ff',{cape:1,r:[0,0,.78],g:1})});
  // a crescent over the hat brim
  for(let i=0;i<7;i++){const a=-2.3+i*.55;box('head',.08,.08+(i>1&&i<5?.03:0),.05,Math.cos(a)*.17,2.13+Math.sin(a)*.17,D.hf-.08,'#f8e8a0',{r:[0,0,a],head:1,g:q.rar>=4})}},
 /* ---- necro ---- */
 shroud(m,K,D,q){const{box,cone,gem,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Lt,rope='#a89870';
  both(s=>{const y=padY(D)+.02;box(UA(s),.38,.09,.44,s*.44,y+.02,0,M,{r:[0,0,s*-.18]});for(let i=0;i<3;i++)cone(UA(s),.12,.22+(i&1)*.08,.08,s*(.34+i*.12),y-.12-i*.02,.18,Dk,{r:[Math.PI,0,0],n:4});box(UA(s),.4,.03,.46,s*.44,y-.035,0,tr,{r:[0,0,s*-.18]})});
  cape(m,D,.62,.86,M,null,true);box('chest',.66,.16,.1,0,1.13,D.f-.06,M,{t:.82});for(let i=-2;i<=2;i++)cone('chest',.11,.16+(i&1)*.06,.05,i*.13,.99,D.f-.02,i&1?Dk:M,{r:[Math.PI,0,0],n:4});
  belt(m,D,rope,tr,q,.62);box('hips',.05,.3,.04,.2,.43,D.f+.02,rope);box('hips',.08,.08,.06,.2,.27,D.f+.02,rope);panel(m,'hips',.22,.4,-.04,.36,D.f+.01,Dk,null,1.3);for(const x of[-.11,.02])cone('hips',.1,.12,.04,x,.12,D.f+.01,Dk,{r:[Math.PI,0,0],n:4});
  box('head',.08,.13,.04,-.18,.47,D.f+.05,'#f0e4c0',{});box('head',.001,.001,.001,0,2,0,M,{head:1});
  // torn veil hanging from the hood
  both(s=>{box('head',.06,.6,.32,s*(D.hs+.01),1.62,-.1,M,{r:[0,0,s*.1],head:1});cone('head',.06,.24,.24,s*(D.hs+.04),1.2,-.1,M,{r:[Math.PI,0,0],n:4,head:1})});box('head',.72,.66,.05,0,1.56,-.66,Dk,{r:[.16,0,0],head:1});for(let i=-1;i<=1;i++)cone('head',.22,.26,.05,i*.24,1.11,-.73,Dk,{r:[Math.PI,0,0],n:4,head:1})},
 bonem(m,K,D,q){const{box,cone,ball,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Dk;
  both(s=>{const y=padY(D)+.07;box(UA(s),.24,.17,.3,s*.45,y,0,M,{t:.8});box(UA(s),.06,.06,.03,s*.4,y+.02,.16,'#201810');box(UA(s),.06,.06,.03,s*.5,y+.02,.16,'#201810');box(UA(s),.11,.05,.04,s*.45,y-.07,.15,Dk);box(UA(s),.26,.035,.32,s*.45,y-.09,0,tr);if(!q.set)for(let i=0;i<3;i++)cone(UA(s),.06,.2,.06,s*(.45+i*.05),y+.14,.08-i*.09,Lt,{r:[0,0,s*-.4],n:4});
   box(LA(s),.035,.36,.36,s*.58,1.11,0,M);box(LA(s),.035,.36,.36,s*.67,1.11,0,M)});
  // ribs and a spine
  box('chest',.07,.42,.06,0,.91,D.f+.012,Lt);for(let i=0;i<3;i++)both(s=>{box('chest',.2,.055,.05,s*.13,1.05-i*.12,D.f+.006,M,{r:[0,s*.2,s*-.22]});box('chest',.055,.09,.05,s*.23,1.0-i*.12,D.f-.02,M,{r:[0,s*.3,0]})});
  for(let i=0;i<6;i++){box('chest',.13,.09,.09,0,1.14-i*.11,D.bk-.01,i&1?M:Lt);cone('chest',.06,.1,.06,0,1.14-i*.11,D.bk-.09,M,{r:[-Math.PI/2,0,0],n:4})}
  belt(m,D,Ac,M,q,.6);box('hips',.18,.15,.12,0,.6,D.f+.035,Lt);both(s=>box('hips',.045,.045,.03,s*.045,.62,D.f+.1,'#201810'));for(let i=-3;i<=3;i++)if(i)box('hips',.075,.24+(i&1)*.08,.05,i*.135,.42-(i&1)*.04,D.f+.0-Math.abs(i)*.022,i&1?M:Lt,{t:1.5});
  // horns of bone on the hood
  both(s=>{for(let i=0;i<3;i++)box('head',.11-i*.025,.2,.11-i*.025,s*(D.hs+.06+i*.085),2.12+i*.13,.04-i*.08,i===2?Lt:M,{r:[-.2*i,0,s*(-.62+i*.16)],head:1});cone('head',.06,.18,.06,s*(D.hs+.29),2.56,-.21,Lt,{r:[-.5,0,s*-.2],n:4,head:1})})},
 lichv(m,K,D,q){const{box,cone,gem,ball,both}=m,[M,Dk,Lt,Ac]=K,tr=q.tr||Ac;
  both(s=>{const y=padY(D)+.06;box(UA(s),.3,.11,.42,s*.45,y,0,Dk,{t:.76});box(UA(s),.32,.035,.44,s*.45,y-.055,0,tr);gem(UA(s),.14,.2,.14,s*.47,y+.17,0,Ac,{g:1});box(LA(s),.08,.38,.38,s*.66,1.11,0,Lt);box(LA(s),.04,.4,.4,s*.71,1.11,0,tr)});
  collar(m,D,M,tr,.46);box('chest',.5,.2,.08,0,1.08,D.f-.03,Dk,{t:.9});gem('chest',.13,.18,.08,0,1.08,D.f+.025,'#a8f4ff',{g:1});
  cape(m,D,.66,.88,Dk,tr,false,q.rar>=4);
  belt(m,D,Lt,tr,q,.6);both(s=>panel(m,'hips',.13,.46,s*.14,.34,D.f+.035,M,tr,1.3));
  // soul flames above the hood
  for(const[x,y,s]of[[0,2.66,1],[-.34,2.5,.7],[.34,2.5,.7]]){gem('head',.11*s,.24*s,.11*s,x,y,.05,'#7ae8ff',{g:1,head:1});gem('head',.06*s,.1*s,.06*s,x,y-.17*s,.05,Ac,{g:1,head:1})}}};

/* ---- relic armors: each adds its own signature on top of its model ---- */
const RELIC_ARMOR={
 // a dragon's robe: a scaled collar, a mane down the back, a cloud sash and a pearl under the chin
 cloudrobe(m,D,q){const{box,cone,gem,ball,both}=m,J='#2a9a88',L='#7af0d8',Au='#e8c050';cape(m,D,.8,.88,'#17685e',Au,true);
  for(let r=0;r<3;r++)for(let i=-2;i<=2;i++)gem('chest',.15,.17,.05,i*.13+(r%2)*.065,1.1-r*.12,D.f+.05+r*.004,r%2?J:'#3cb8a2',{});box('chest',.62,.05,.05,0,1.2,D.f+.03,Au);gem('chest',.13,.14,.1,0,.72,D.f+.09,'#f4fff8',{g:1});
  both(s=>{for(let i=0;i<3;i++)cone('chest',.12,.26-i*.04,.12,s*(.42+i*.12),1.2-i*.05,D.bk+.24,i%2?L:J,{r:[-.3,0,s*(-.35-i*.3)],n:4});box('head',.03,.34,.03,s*.3,2.42,.05,Au,{r:[0,0,s*-.45],head:1});box('head',.03,.16,.03,s*.43,2.52,.05,Au,{r:[0,0,s*.5],head:1});ball('hips',.17,.15,.13,s*.3,.36,D.f+.05,'#e8fbf6')});
  for(let i=0;i<4;i++)gem('cape',.08,.2,.1,0,1.04-i*.24,D.bk-.2-i*.045,L,{cape:1,g:.6})},
 tollplate(m,D,q){const{box,cyl,both}=m,g='#e8b848';for(let i=-3;i<=3;i++){cyl('chest',.085,.03,.085,i*.085,1.1-Math.sin((i+3)/6*Math.PI)*.17,D.f+.06,g,{r:[Math.PI/2,0,0],n:8})}for(const x of[-.3,.3]){box('hips',.025,.14,.02,x,.51,D.f+.06,g);cyl('hips',.12,.04,.12,x,.4,D.f+.06,g,{r:[Math.PI/2,0,0],n:8})}
  both(s=>box('head',.08,.3,.08,s*.36,2.3,0,g,{r:[0,0,s*-.35],head:1}));box('head',.62,.07,.07,0,2.06,D.hf+.005,'#fff0b0',{g:1,head:1})},
 ironheart(m,D,q){const{box,gem,cone,both}=m;box('chest',.24,.24,.06,0,.93,D.f+.24,'#3a3a46',{r:[0,0,Math.PI/4]});gem('chest',.18,.2,.11,0,.93,D.f+.28,'#ff3a30',{g:1});both(s=>{box('chest',.025,.3,.02,s*.19,.9,D.f+.07,'#e0402c',{g:1,r:[0,0,s*-.5]});box(UL(s),.12,.3,.42,s*(D.hw+.01),.4,0,'#5a606c',{r:[0,0,s*.14]});box(UL(s),.13,.04,.44,s*(D.hw+.04),.27,0,'#c0382c',{r:[0,0,s*.14]})})},
 huntersveil(m,D,q){const{box,cone,both}=m,g='#5af0a0';both(s=>{box('head',.11,.05,.03,s*.14,1.72,D.hf-.02,g,{g:1,head:1});box('cape',.05,.9,.04,s*.42,.68,D.bk-.22,'#37946e',{cape:1,r:[.2,0,s*.06]})});cape(m,D,.8,.9,'#1f4a38',null,true)},
 voidmantle(m,D,q){const{box,gem,both}=m;cape(m,D,.86,.94,'#231640',null,true);for(const[x,y]of[[-.24,.98],[.16,.8],[-.08,.56],[.3,1.04],[.06,.36],[-.32,.5]])box('cape',.055,.055,.03,x,y,D.bk-.17-(1.17-y)*.2,'#d8b0ff',{cape:1,g:1,r:[0,0,.78]});
  both(s=>{gem('chest',.11,.26,.11,s*.72,1.72,D.bk+.1,'#a86aff',{g:1,r:[0,0,s*-.4]});gem('chest',.07,.16,.07,s*.86,1.46,D.bk+.1,'#d8b0ff',{g:1,r:[0,0,s*-.6]})})},
 lichcrown(m,D,q){const{box,cone,gem,both}=m,b='#e8dec8';for(let i=0;i<3;i++)both(s=>box('chest',.19,.045,.04,s*.14,.99-i*.11,D.f+.065,b,{r:[0,s*.2,s*-.22]}));box('chest',.055,.36,.04,0,.87,D.f+.07,b);
  for(let i=-2;i<=2;i++)cone('head',.09,.34-Math.abs(i)*.06,.07,i*.17,2.52-Math.abs(i)*.06,D.hf-.3,b,{r:[.1,0,i*-.14],n:4,head:1});gem('head',.12,.16,.08,0,2.38,D.hf-.18,'#5fe0f0',{g:1,head:1})}};

/* ---- rarity, stars and sets on armor ---- */
function rarityBits(m,D,q){const{box,gem,cone,both}=m,r=q.rar,c=q.rc;if(r>=3)both(s=>{const y=padY(D);gem(UA(s),.085,.11,.085,s*.47,y+.04,.215,c,{g:r>=4});if(r>=3)box(UA(s),.13,.13,.03,s*.47,y+.04,.2,q.tr,{r:[0,0,Math.PI/4]})});
 // Legendary and up: thin lit edges
 if(r>=4){both(s=>{const y=padY(D);box(UA(s),.24,.022,.022,s*.47,y-.075,.235,c,{g:1});box(UA(s),.022,.022,.36,s*.62,y-.075,0,c,{g:1});box(LA(s),.022,.245,.245,s*.73,1.11,0,c,{g:1})});
  box('hips',waist(D).w*1.5,.022,.022,0,.535,waist(D).f+.04,c,{g:1});box('chest',.3,.022,.022,0,1.17,D.bk-.01,c,{g:1})}
 // Mythic and up: shards that hang behind the shoulders, and a small crest
 if(r>=5&&!q.set&&!q.wings){both(s=>{const y=padY(D);for(let i=0;i<3;i++)gem('chest',.075,.19-i*.04,.075,s*(.66+i*.13),y+.34-i*.13,D.bk+.08,c,{g:1,r:[0,0,s*(-.5-i*.3)]})});
  if(r===5){gem('head',.1,.17,.08,0,D.top+.34,0,c,{g:1,head:1});both(s=>gem('head',.06,.1,.05,s*.16,D.top+.24,0,c,{g:1,head:1}))}}}
// stars on armor: little studs in a row under the belt, gold for 1 to 5, blood red from 6
function starBits(m,D,n,set){const{box}=m,f=waist(D).f;n=Math.max(0,Math.min(10,n|0));if(!n)return;const red=Math.max(0,n-5),shown=Math.min(5,n);
 for(let i=0;i<shown;i++){const x=(i-(shown-1)/2)*.095,c=i<red?'#e0243a':'#ffc82a';box('hips',.052,.052,.03,x,.495,f+.072,c,{g:1,r:[0,0,Math.PI/4]})}
 if(n>=10)box('hips',.5,.016,.02,0,.453,f+.07,'#ff4a58',{g:1})}
// the set pieces the hero already had, now part of the same outfit. They are written around the chest and head bones.
export const SET_AT={chest:[0,.97,0],head:[0,1.24,0]};

// a.cls, a.base, a.rar 0..6, a.stars, a.relic, a.set (a finished set), a.col (relic colour)
export function armorParts(a){const out=[],m=maker(out),cls=a.cls,D=BODY[cls]||BODY.paladin,base=ARMOR[a.base]&&(BASES[cls]||[]).includes(a.base)?a.base:DEFAULT_BASE[cls]||'plate',r=Math.max(0,Math.min(6,a.rar|0)),
 q={rar:r,set:!!a.set,wings:!!a.wings,rc:r===6&&a.col?a.col:TINT[r],tr:r===6?'#e4c060':TRIM[r]};
 ARMOR[base](m,PAL[base],D,q);if(a.relic&&RELIC_ARMOR[a.relic])RELIC_ARMOR[a.relic](m,D,q);rarityBits(m,D,q);starBits(m,D,a.stars,a.set);return out}

/* ================= OFFHANDS ================= */
// Three shapes for each kind, one for each of its names. Coordinates are those of the bone that carries it (l: true).
const OFF={
 // shields are held in the left hand; the face looks to +z, the top is +y
 shield(m,v,q){const{box,cone,gem,cyl,both}=m,L={local:'shield'},rim=q.tr||'#8a8e9c',
  b=(w,h,d,x,y,z,c,o)=>box('handslot.l',w,h,d,x,y,z,c,{...L,...o}),g=(w,h,d,x,y,z,c,o)=>gem('handslot.l',w,h,d,x,y,z,c,{...L,...o}),cn=(w,h,d,x,y,z,c,o)=>cone('handslot.l',w,h,d,x,y,z,c,{...L,...o});
  if(v===1){// tower: a tall door of a shield
   b(.76,1.18,.1,0,.02,.24,'#4a5070');b(.66,1.08,.05,0,.02,.30,'#6a7294');for(const y of[.58,-.54])b(.82,.09,.14,0,y,.25,rim);both(s=>{b(.08,1.18,.13,s*.37,.02,.25,rim);for(const y of[.38,.02,-.34])b(.06,.06,.05,s*.37,y,.33,'#e0d4a0')});
   b(.1,1.0,.05,0,.02,.33,'#c8a04c');b(.6,.1,.05,0,.14,.33,'#c8a04c');cyl('handslot.l',.26,.1,.26,0,.14,.36,rim,{...L,r:[Math.PI/2,0,0],n:8})}
  else if(v===2){// heater: flat top, sharp foot
   b(.9,.46,.09,0,.24,.25,'#8a2c2c');b(.6,.36,.09,0,-.17,.25,'#8a2c2c',{t:1.5});b(.23,.22,.09,0,-.45,.25,'#8a2c2c',{t:2.6});b(.96,.08,.12,0,.5,.25,rim);both(s=>{b(.07,.5,.12,s*.45,.24,.25,rim);b(.07,.5,.12,s*.29,-.3,.25,rim,{r:[0,0,-s*.56]})});cn(.2,.16,.12,0,-.62,.25,rim,{r:[Math.PI,0,0],n:4});
   both(s=>b(.14,.5,.05,s*.14,-.02,.31,'#ecdcae',{r:[0,0,s*.7]}));g(.2,.2,.1,0,.2,.32,'#e8c050')}
  else{// kite: round shoulders running to a long point
   b(.66,.14,.09,0,.54,.25,'#31508c',{t:.62});b(.82,.4,.09,0,.27,.25,'#31508c');b(.43,.42,.09,0,-.14,.25,'#31508c',{t:1.9});b(.13,.34,.09,0,-.52,.25,'#31508c',{t:3.3});
   b(.54,.05,.12,0,.62,.25,rim);both(s=>{b(.065,.42,.12,s*.41,.27,.25,rim);b(.065,.48,.12,s*.31,-.14,.25,rim,{r:[0,0,-s*.76]});b(.065,.38,.12,s*.14,-.52,.25,rim,{r:[0,0,-s*.42]});b(.065,.2,.12,s*.36,.54,.25,rim,{r:[0,0,s*.9]})});
   b(.12,.92,.05,0,.0,.31,'#e8e0cc');b(.62,.12,.05,0,.24,.31,'#e8e0cc');g(.15,.15,.09,0,.24,.35,'#e8c050')}
  if(q.rar>=2)g(.11,.14,.09,0,v===1?.14:v===2?.2:.24,v===1?.44:.4,q.rc,{g:q.rar>=4});
  if(q.rar>=3)both(s=>g(.08,.1,.07,s*.27,.44,.34,q.rc,{g:q.rar>=4}));
  if(q.rar>=4){const y=v===1?.66:.66;b(.5,.022,.022,0,y,.27,q.rc,{g:1});both(s=>b(.022,.6,.022,s*(v===1?.43:v===2?.51:.47),.14,.28,q.rc,{g:1}))}
  if(q.rar>=5){both(s=>cn(.11,.3,.09,s*.5,.62,.24,q.rc,{g:1,r:[0,0,s*-.7],n:4}));cn(.12,.3,.09,0,.82,.24,q.rc,{g:1,n:4})}},
 // totems ride on the back, behind the right shoulder
 totem(m,v,q){const{box,cone,gem,cyl,ball,both}=m,wood='#7a4c2a',dk='#4a2c18',z=q.D.bk-.2,x=-.42,tr=q.tr||'#a89070';
  cyl('chest',.13,1.62,.13,x,1.22,z,wood,{n:7,r:[0,0,.16]});const tx=x-.13,ty=2.02;
  for(const y of[.62,1.56])cyl('chest',.16,.07,.16,x-(y-1.22)*.16,y,z,tr,{n:7,r:[0,0,.16]});
  if(v===1){// skull totem
   box('chest',.34,.3,.3,tx,ty+.1,z,'#e8dcc0',{t:1.1});box('chest',.2,.12,.24,tx,ty-.09,z+.02,'#d0c4a4');both(s=>{box('chest',.08,.09,.04,tx+s*.08,ty+.1,z-.15,'#201410');box('chest',.08,.09,.04,tx+s*.08,ty+.1,z+.15,'#201410');cone('chest',.11,.34,.11,tx+s*.25,ty+.27,z,'#f0e8d0',{r:[0,0,s*-.85],n:5})});
   for(let i=0;i<3;i++)box('chest',.06,.2,.04,x+.16,1.72-i*.13,z,i&1?'#a83028':'#e8dcc0',{r:[0,0,.5]})}
  else if(v===2){// blood totem
   gem('chest',.34,.52,.34,tx,ty+.16,z,'#c02830',{g:q.rar>=4});both(s=>{cone('chest',.09,.36,.09,tx+s*.2,ty+.02,z,dk,{r:[0,0,s*-.55],n:4});gem('chest',.1,.2,.1,tx+s*.27,ty+.22,z,'#e8404a',{g:q.rar>=4})});
   for(const[dx,dy,r]of[[.14,-.34,-.5],[.2,-.22,-.8],[-.2,-.4,.4]])box('chest',.09,.36,.03,tx+dx,ty+dy,z-.04,'#b8342c',{r:[0,0,r],t:.4})}
  else{// war totem: two banners and an axe
   box('chest',.58,.07,.09,tx,ty-.02,z,dk,{r:[0,0,.16]});both(s=>{box('chest',.2,.5,.035,tx+s*.2,ty-.31+s*.03,z,'#a83028',{r:[0,0,.1],t:1.06});box('chest',.21,.06,.04,tx+s*.2+.02,ty-.52+s*.03,z,'#e0b050',{r:[0,0,.1]})});
   box('chest',.09,.34,.09,tx,ty+.14,z,dk,{r:[0,0,.16]});box('chest',.3,.24,.06,tx+.17,ty+.2,z,'#b8c0cc',{t:1.7,r:[0,0,-Math.PI/2]});box('chest',.3,.24,.06,tx-.2,ty+.26,z,'#8a929e',{t:1.7,r:[0,0,Math.PI/2]})}
  if(q.rar>=2)gem('chest',.11,.14,.09,x,1.34,z-.1,q.rc,{g:q.rar>=4});if(q.rar>=4)cyl('chest',.175,.025,.175,x-.02,1.36,z,q.rc,{g:1,n:7,r:[0,0,.16]});if(q.rar>=5)both(s=>gem('chest',.07,.18,.07,tx+s*.42,ty+.34,z,q.rc,{g:1,r:[0,0,s*-.6]}))},
 // vials hang on the right hip
 vial(m,v,q){const{box,cyl,ball,gem,cone}=m,f=q.D.f,x=-.3,z=f+.05,glass=['#62c832','#a054e0','#d0e838'][v],cork='#a87848',tr=q.tr||'#8a8490';
  box('hips',.34,.07,.06,x,.6,f+.01,'#3a2418');
  if(v===0){cyl('hips',.15,.3,.15,x,.4,z+.02,glass,{n:8,g:q.rar>=4});cyl('hips',.165,.035,.165,x,.43,z+.02,tr,{n:8});cyl('hips',.07,.09,.07,x,.59,z+.02,glass,{n:6});cyl('hips',.09,.06,.09,x,.66,z+.02,cork,{n:6});box('hips',.035,.16,.02,x-.03,.38,z+.1,'#e8ffd8')}
  else if(v===1){ball('hips',.28,.28,.22,x,.39,z+.04,glass);cyl('hips',.09,.13,.09,x,.57,z+.04,glass,{n:6});cyl('hips',.13,.035,.13,x,.62,z+.04,tr,{n:8});ball('hips',.09,.09,.09,x,.69,z+.04,cork);box('hips',.05,.05,.02,x-.06,.43,z+.155,'#f0e0ff');box('hips',.29,.03,.23,x,.37,z+.04,tr)}
  else for(let i=0;i<3;i++){const xx=x-.11+i*.11,c=['#d0e838','#50d8c0','#e8603a'][i];cyl('hips',.085,.25,.085,xx,.43,z+.01,c,{n:6,g:q.rar>=4});cyl('hips',.095,.035,.095,xx,.57,z+.01,tr,{n:6});cyl('hips',.06,.06,.06,xx,.62,z+.01,cork,{n:6})}
  if(q.rar>=2)gem('hips',.08,.1,.07,x,.6,f+.06,q.rc,{g:q.rar>=4});if(q.rar>=5)for(const[a,b]of[[-.22,.68],[.2,.72],[.0,.82]])gem('hips',.045,.09,.045,x+a,b,z+.06,q.rc,{g:1})},
 // the quiver sits on the back
 quiver(m,v,q){const{box,cyl,cone,gem}=m,z=q.D.bk-.07,x=.04,rz=-.5,sn=Math.sin(-rz),cs=Math.cos(rz),
  at=(u,off=0)=>[x+sn*u+cs*off,1.0+cs*u-sn*off],leather=['#8a5a30','#3c6a38','#4a3a3e'][v],tr=q.tr||'#c8a060',
  P=(k,w,h,d,u,off,zz,c,o)=>{const[a,b]=at(u,off);k('chest',w,h,d,a,b,z+zz,c,{r:[0,0,rz],...o})};
  if(v===2){P(box,.34,.62,.22,0,0,0,leather);for(const u of[-.28,.28])P(box,.37,.07,.25,u,0,0,tr);P(box,.3,.08,.2,.34,0,0,'#22181a');for(let i=0;i<6;i++)P(box,.05,.17,.05,.43+(i&1)*.03,-.1+(i%3)*.1,i>2?.05:-.05,i&1?'#c8ccd4':'#8a929e')}
  else{const R=v===1?.31:.26;P(cyl,R,.72,R*.8,0,0,0,leather,{n:8});P(cyl,R*1.1,.07,R*.9,.34,0,0,v===1?'#d8ccb0':tr,{n:8});P(cyl,R*1.08,.07,R*.88,-.34,0,0,tr,{n:8});if(v===1){for(let i=0;i<6;i++)P(box,.09,.11,.09,.38,(i-2.5)*.055,(i&1?.08:-.08),i&1?'#e8dcc0':'#b8a888',{r:[.4,i,rz]})}
   const n=v===1?5:3,fc=v===1?['#d8402c','#e8e0d0','#d8402c','#e8a830','#d8402c']:['#e8e0d0','#c8402c','#e8e0d0'];for(let i=0;i<n;i++){const off=(i-(n-1)/2)*.06,h=.5+((i*3)%4)*.035;P(box,.03,.22,.03,h,off,(i&1?.04:-.04),'#c8a878');P(box,.09,.13,.02,h+.13,off,(i&1?.04:-.04),fc[i])}}
  if(q.rar>=2)P(gem,.11,.14,.1,0,0,-.14,q.rc,{g:q.rar>=4});if(q.rar>=4)P(box,.36,.022,.27,.12,0,0,q.rc,{g:1});if(q.rar>=5)for(const off of[-.26,.26])P(gem,.07,.18,.07,.55,off,0,q.rc,{g:1})},
 // books are carried open-side up in the left hand
 tome(m,v,q){const{box,gem,cyl,ball}=m,L={local:v===2?'held':'book'},b=(w,h,d,x,y,z,c,o)=>box('handslot.l',w,h,d,x,y,z,c,{...L,...o}),g=(w,h,d,x,y,z,c,o)=>gem('handslot.l',w,h,d,x,y,z,c,{...L,...o}),tr=q.tr||'#c8a860';
  if(v===0){b(.52,.09,.4,0,.02,.14,'#2c4c9c');b(.48,.1,.36,0,.11,.14,'#f0e8d4');b(.52,.05,.4,0,.19,.14,'#2c4c9c');b(.06,.24,.4,-.27,.1,.14,'#1e3470');for(const x of[-.22,.22])for(const z of[-.02,.3])b(.09,.07,.09,x,.2,z,tr);g(.14,.07,.14,0,.23,.14,q.rar?q.rc:'#8ad0ff',{g:q.rar>=4})}
  else if(v===1){b(.54,.11,.44,0,.02,.14,'#2a1c30');b(.5,.15,.4,0,.15,.14,'#d8ccb0');b(.54,.08,.44,0,.27,.14,'#2a1c30');b(.08,.36,.45,-.28,.14,.14,'#1c1220');b(.58,.38,.06,0,.14,.05,'#8a8490',{});b(.58,.38,.06,0,.14,.25,'#8a8490');ball('handslot.l',.17,.09,.17,0,.33,.14,'#e8e0d0',L);g(.07,.07,.07,0,.38,.14,q.rar?q.rc:'#ff4a8a',{g:1})}
  else{// codex: a tall bound stack with scroll rods
   b(.34,.34,.3,0,.14,.14,'#e8dcc0');b(.38,.07,.34,0,-.05,.14,'#8a4a28');b(.38,.07,.34,0,.33,.14,'#8a4a28');for(const x of[-.22,.22]){cyl('handslot.l',.09,.54,.09,x,.14,.14,'#a86a38',{...L,n:7});ball('handslot.l',.11,.11,.11,x,.43,.14,tr,L)}b(.08,.36,.02,.06,.1,.3,'#b83228');g(.11,.13,.07,-.05,.16,.31,q.rar?q.rc:'#8af0a0',{g:q.rar>=4})}
  if(q.rar>=4){b(.56,.02,.02,0,.0,.36,q.rc,{g:1});b(.56,.02,.02,0,.0,-.07,q.rc,{g:1})}if(q.rar>=5)for(const[x,y]of[[-.3,.5],[.28,.58],[0,.68]])g(.06,.13,.06,x,y,.14,q.rc,{g:1})},
 // soul vessels in the left hand
 phyl(m,v,q){const{box,cyl,gem,cone,ball,ring}=m,L={local:'held'},b=(w,h,d,x,y,z,c,o)=>box('handslot.l',w,h,d,x,y,z,c,{...L,...o}),c_=(w,h,d,x,y,z,c,o)=>cyl('handslot.l',w,h,d,x,y,z,c,{...L,...o}),g=(w,h,d,x,y,z,c,o)=>gem('handslot.l',w,h,d,x,y,z,c,{...L,...o}),tr=q.tr||'#c0a050';
  if(v===0){// a little golden reliquary
   b(.32,.07,.32,0,.0,.08,tr);for(const x of[-.13,.13])for(const z of[-.05,.21])b(.05,.28,.05,x,.16,z,tr);b(.34,.07,.34,0,.32,.08,tr);cone('handslot.l',.3,.18,.3,0,.45,.08,tr,{...L,n:4});g(.17,.24,.17,0,.17,.08,'#8affa0',{g:1})}
  else if(v===1){// soul jar
   c_(.3,.3,.3,0,.15,.08,'#2a8a90',{n:8});c_(.22,.07,.22,0,.34,.08,'#1c5a60',{n:8});c_(.27,.08,.27,0,.41,.08,'#6a4a30',{n:8});ball('handslot.l',.12,.12,.12,0,.5,.08,'#e8dcc0',L);c_(.32,.04,.32,0,.06,.08,tr,{n:8});b(.09,.11,.02,0,.18,.235,'#c8fff0',{g:1});b(.035,.035,.02,-.03,.2,.245,'#0a3a3a');b(.035,.035,.02,.03,.2,.245,'#0a3a3a')}
  else{// bone totem: a skull on a knotted stick
   c_(.07,.46,.07,0,.12,.08,'#cfc2a2',{n:6});for(const y of[-.04,.2])c_(.11,.05,.11,0,y,.08,'#8a7a58',{n:6});b(.24,.21,.22,0,.46,.08,'#e8dec4',{t:1.1});b(.14,.08,.18,0,.33,.09,'#d4c8a8');for(const x of[-.06,.06])b(.06,.065,.03,x,.47,.195,'#80ff90',{g:1});for(const s of[-1,1]){b(.05,.2,.02,s*.14,.2,.08,'#5a3a70',{r:[0,0,s*.4]});cone('handslot.l',.07,.18,.07,s*.15,.57,.08,'#e8dec4',{...L,r:[0,0,s*-.7],n:4})}}
  if(q.rar>=2)g(.09,.11,.08,0,v===2?.1:.0,v===0?.26:v===1?.25:.15,q.rc,{g:q.rar>=4});if(q.rar>=4)c_(.34,.022,.34,0,-.045,.08,q.rc,{g:1,n:8});if(q.rar>=5)for(const[x,y]of[[-.25,.42],[.25,.5],[0,.72]])g(.06,.12,.06,x,y,.08,q.rc,{g:1})},
 // beads lie round the neck and wrap the right wrist
 beads(m,v,q){const{box,ball,gem,cone}=m,f=q.D.f,col=[['#9a6a3c','#6a4424'],['#4ac08a','#228a5c'],['#e0d8c8','#8a3038']][v],s=v===1?.115:v===2?.075:.09,n=v===2?19:v===1?11:13,drop=v===2?.52:v===1?.3:.36,wide=v===2?.34:.31;
  for(let i=0;i<n;i++){const u=i/(n-1)*2-1,x=u*wide,y=1.19-drop*(1-u*u),z=f+.075-Math.abs(u)*.11;ball('chest',s,s,s,x,y,z,i&1?col[1]:col[0],{g:q.rar>=5&&!(i%4)?1:0})}
  if(v===2){box('chest',.07,.07,.07,0,1.19-drop-.07,f+.08,'#e8b848');cone('chest',.14,.2,.08,0,1.19-drop-.2,f+.08,'#c03038',{n:6})}
  else if(v===1){gem('chest',.13,.17,.09,0,1.19-drop-.1,f+.085,'#6ae8b0',{g:q.rar>=4})}
  else{box('chest',.09,.13,.05,0,1.19-drop-.09,f+.085,'#d8a840')}
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2;ball('lowerarm.r',s*.9,s*.9,s*.9,-.66,1.11+Math.sin(a)*.15,Math.cos(a)*.15,i&1?col[1]:col[0])}
  if(q.rar>=2)gem('chest',.085,.1,.07,wide*.66,1.19-drop*.6,f+.085,q.rc,{g:q.rar>=4});if(q.rar>=3)gem('chest',.085,.1,.07,-wide*.66,1.19-drop*.6,f+.085,q.rc,{g:q.rar>=4})},
 // idols are held in the left hand
 idol(m,v,q){const{box,cyl,cone,gem,ball}=m,L={local:'held'},b=(w,h,d,x,y,z,c,o)=>box('handslot.l',w,h,d,x,y,z,c,{...L,...o}),cn=(w,h,d,x,y,z,c,o)=>cone('handslot.l',w,h,d,x,y,z,c,{...L,...o}),g=(w,h,d,x,y,z,c,o)=>gem('handslot.l',w,h,d,x,y,z,c,{...L,...o}),eye=q.rar?q.rc:'#b8ff60';
  if(v===0){// oak: a carved little figure
   b(.3,.08,.26,0,.0,.14,'#5a3a20');b(.24,.24,.2,0,.16,.14,'#a8743c',{t:.8});b(.3,.23,.22,0,.4,.14,'#b8844a');b(.32,.05,.24,0,.5,.14,'#6a4424');for(const x of[-.07,.07])b(.055,.05,.03,x,.42,.26,eye,{g:1});b(.05,.09,.04,0,.35,.26,'#6a4424');for(const x of[-.17,.17])b(.06,.2,.08,x,.17,.14,'#8a5c30')}
  else if(v===1){// moss: a mossy standing stone
   b(.34,.09,.3,0,.0,.14,'#5a5a60');b(.3,.42,.22,0,.25,.14,'#8a8a92',{t:.72});b(.25,.09,.24,0,.49,.14,'#5c9a34');b(.11,.15,.05,-.1,.34,.25,'#5c9a34');b(.14,.08,.05,.08,.08,.27,'#4a8228');for(const x of[-.05,.06])b(.045,.045,.03,x,.27,.255,eye,{g:1});b(.11,.028,.03,0,.19,.255,eye,{g:1});ball('handslot.l',.1,.1,.1,.11,.55,.14,'#e8a0c0',L)}
  else{// antler: a skull crowned with horns
   cyl('handslot.l',.09,.3,.09,0,.1,.14,'#6a4424',{...L,n:6});b(.22,.2,.2,0,.34,.14,'#e8dec4',{t:1.15});b(.11,.1,.14,0,.23,.18,'#d4c8a8');for(const s of[-1,1]){b(.055,.055,.03,s*.06,.36,.245,eye,{g:1});b(.05,.3,.05,s*.17,.54,.14,'#c8a878',{r:[0,0,s*-.55]});b(.045,.2,.045,s*.3,.69,.14,'#c8a878',{r:[0,0,s*-.15]});b(.04,.16,.04,s*.18,.68,.14,'#c8a878',{r:[0,0,s*.3]})}b(.24,.06,.22,0,.21,.14,'#5c9a34')}
  if(q.rar>=2)g(.09,.11,.08,0,.0,.3,q.rc,{g:q.rar>=4});if(q.rar>=4)cyl('handslot.l',.4,.02,.36,0,-.05,.14,q.rc,{...L,g:1,n:8});if(q.rar>=5)for(const[x,y]of[[-.3,.5],[.3,.56],[0,.86]])g(.06,.12,.06,x,y,.14,q.rc,{g:1})}};
// o.kind, o.v (0..2: which of the three names), o.rar, o.cls (the wearer), o.col
export function offhandParts(o){const out=[],m=maker(out),f=OFF[o.kind];if(!f)return out;const r=Math.max(0,Math.min(6,o.rar|0));
 f(m,Math.max(0,Math.min(2,o.v|0)),{rar:r,rc:r===6&&o.col?o.col:TINT[r],tr:r===6?'#e4c060':TRIM[r],D:BODY[o.cls]||BODY[OFF_KINDS[o.kind]]});
 // small things held in a hand are drawn a size up, so they read on a phone
 const k=o.kind==='idol'||o.kind==='phyl'?1.3:o.kind==='tome'?1.15:1;if(k!==1)for(const p of out){p.s=p.s.map(x=>x*k);p.p=[p.p[0]*k,p.p[1]*k,.14+(p.p[2]-.14)*k]}return out}

/* ================= RINGS AND AMULETS ================= */
// stone colour, metal, and the cut of the piece (for the card and the icons; the hero wears the small fitted model)
export const JEWEL={garnet:['#e0243a','#d8a848','round'],eagle:['#f0c040','#d8a848','crest'],quick:['#c8f4ff','#c4ccd8','twist'],blood:['#b01830','#6a5a60','claw'],moon:['#cfe0ff','#c4ccd8','moon'],onyx:['#2a2438','#8a8490','square'],wind:['#70f0c0','#c4ccd8','wings'],
 bone:['#e8dcc0','#7a5a3a','fang'],sapph:['#2a6ae8','#c4ccd8','drop'],emer:['#22c060','#d8a848','drop'],medal:['#ffd860','#d8a848','coin'],talis:['#8a929e','#5a606c','shield'],amber:['#f09820','#a86a30','round'],wolf:['#f0ead8','#4a3a30','fang'],
 u_soulreaper:['#8a5aff','#3a2a50','claw'],u_phoenixband:['#ff7a20','#d8a848','wings'],u_crown:['#ffd860','#d8a848','crown'],
 r_fatesring:['#3ee0c0','#e8e4d0','eye'],r_skyfury:['#7ad4ff','#c4ccd8','bolt'],r_ouroboros:['#6fe060','#2a8a48','snake'],r_eclipse:['#ffb040','#1c141c','moon'],r_stillloop:['#4ab8ff','#c4ccd8','twist'],
 r_worldheart:['#e07a2a','#d8a848','heart'],r_winterheart:['#8adcfa','#c4ccd8','heart'],r_bloodmoon:['#ff4a50','#5a2a30','moon'],r_hourglass:['#ffd860','#d8a848','glass'],r_sexton:['#8affb0','#8a9488','bell'],r_gleam:['#ffd45a','#d8a848','eye']};
export function jewelParts(o){const out=[],m=maker(out),{box,cyl,cone,gem,ring,ball}=m,J=JEWEL[o.key]||JEWEL[o.slot==='ring'?'garnet':'bone'],[st,metal,cut]=J,r=Math.max(0,Math.min(6,o.rar|0)),ringSlot=o.slot==='ring',glow=r>=4||/^r_/.test(o.key||'');
 // the stone, of its own shape, drawn around (0,y)
 const stone=(y,z,k)=>{const b='chest';
  if(cut==='square')box(b,.34*k,.3*k,.18*k,0,y,z,st,{g:glow});else if(cut==='drop'){gem(b,.36*k,.54*k,.24*k,0,y,z,st,{g:glow});cyl(b,.2*k,.07*k,.2*k,0,y+.27*k,z,metal,{n:8})}
  else if(cut==='coin'){cyl(b,.54*k,.09*k,.54*k,0,y,z,metal,{r:[Math.PI/2,0,0],n:12});cyl(b,.36*k,.11*k,.36*k,0,y,z+.02,st,{r:[Math.PI/2,0,0],n:12,g:glow});box(b,.12*k,.12*k,.13*k,0,y,z+.03,metal,{r:[0,0,.78]})}
  else if(cut==='shield'){box(b,.4*k,.3*k,.1*k,0,y+.08*k,z,metal);box(b,.16*k,.2*k,.1*k,0,y-.16*k,z,metal,{t:2.5});box(b,.1*k,.36*k,.05*k,0,y,z+.07*k,st,{g:glow});box(b,.3*k,.08*k,.05*k,0,y+.08*k,z+.07*k,st,{g:glow})}
  else if(cut==='fang'){cone(b,.2*k,.56*k,.18*k,0,y-.06*k,z,st,{r:[Math.PI,0,.14],n:5});cyl(b,.22*k,.12*k,.2*k,0,y+.24*k,z,metal,{n:6});if(o.key==='wolf')for(const s of[-1,1])cone(b,.11*k,.32*k,.11*k,s*.2*k,y+.05*k,z,st,{r:[Math.PI,0,s*.4],n:5});else{box(b,.24*k,.09*k,.2*k,0,y+.34*k,z,st)}}
  else if(cut==='crest'){box(b,.34*k,.34*k,.1*k,0,y,z,metal,{r:[0,0,.78]});gem(b,.2*k,.26*k,.16*k,0,y,z+.05,st,{g:glow});for(const s of[-1,1])cone(b,.12*k,.3*k,.07*k,s*.28*k,y+.06*k,z,metal,{r:[0,0,s*-1.2],n:4})}
  else if(cut==='wings'){gem(b,.24*k,.3*k,.2*k,0,y,z,st,{g:glow});for(const s of[-1,1])for(let i=0;i<3;i++)box(b,(.3-i*.06)*k,.07*k,.07*k,s*(.24-i*.015)*k,y+(.09-i*.09)*k,z,i?metal:st,{r:[0,0,s*(.5-i*.2)]})}
  else if(cut==='moon'){for(let i=0;i<8;i++){const a=-2.5+i*.52,w=(i>1&&i<6?.16:.1)*k;box(b,w,w,.12*k,Math.cos(a)*.2*k-.03,y+Math.sin(a)*.2*k,z,metal,{r:[0,0,a]})}gem(b,.2*k,.24*k,.18*k,.06*k,y,z+.02,st,{g:glow})}
  else if(cut==='heart'){for(const s of[-1,1])box(b,.26*k,.3*k,.2*k,s*.1*k,y+.04*k,z,st,{r:[0,0,s*-.7],g:glow});box(b,.24*k,.24*k,.18*k,0,y-.08*k,z,st,{r:[0,0,.78],g:glow});box(b,.08*k,.14*k,.08*k,0,y+.22*k,z,metal)}
  else if(cut==='glass'){for(const s of[-1,1]){cone(b,.28*k,.24*k,.28*k,0,y+s*.11*k,z,st,{r:[s>0?Math.PI:0,0,0],n:6,g:glow});cyl(b,.36*k,.07*k,.36*k,0,y+s*.26*k,z,metal,{n:8});box(b,.035*k,.52*k,.035*k,s*.16*k,y,z,metal)}}
  else if(cut==='bell'){cyl(b,.3*k,.26*k,.3*k,0,y,z,metal,{n:8});cyl(b,.42*k,.08*k,.42*k,0,y-.15*k,z,metal,{n:8});ball(b,.22*k,.18*k,.22*k,0,y+.13*k,z,metal);ball(b,.1*k,.1*k,.1*k,0,y-.23*k,z,st,{g:1});box(b,.07*k,.07*k,.04*k,0,y,z+.16*k,st,{g:glow})}
  else if(cut==='crown'){box(b,.5*k,.12*k,.14*k,0,y-.08*k,z,metal);for(let i=-2;i<=2;i++){cone(b,.1*k,(.26-Math.abs(i)*.05)*k,.1*k,i*.11*k,y+(.1-Math.abs(i)*.03)*k,z,metal,{n:4})}gem(b,.14*k,.14*k,.1*k,0,y-.08*k,z+.08*k,st,{g:1})}
  else if(cut==='eye'){box(b,.42*k,.24*k,.12*k,0,y,z,metal,{r:[0,0,0]});for(const s of[-1,1])box(b,.18*k,.18*k,.11*k,s*.2*k,y,z,metal,{r:[0,0,.78]});ball(b,.24*k,.22*k,.14*k,0,y,z+.05*k,st,{g:glow});box(b,.06*k,.14*k,.05*k,0,y,z+.13*k,'#141018')}
  else if(cut==='bolt'){box(b,.14*k,.36*k,.12*k,.06*k,y+.1*k,z,st,{r:[0,0,-.55],g:glow});box(b,.24*k,.09*k,.13*k,0,y-.02*k,z,st,{g:glow});cone(b,.15*k,.4*k,.12*k,-.08*k,y-.19*k,z,st,{r:[Math.PI,0,-.5],n:4,g:glow})}
  else if(cut==='snake'){ball(b,.26*k,.2*k,.18*k,0,y,z,metal);for(const s of[-1,1])box(b,.05*k,.05*k,.04*k,s*.07*k,y+.03*k,z+.09*k,st,{g:1});box(b,.03*k,.12*k,.03*k,0,y-.14*k,z+.04*k,'#e04050')}
  else if(cut==='claw'){gem(b,.3*k,.34*k,.26*k,0,y,z,st,{g:glow});for(const[dx,dy,a]of[[-.17,.12,.8],[.17,.12,-.8],[-.17,-.12,2.35],[.17,-.12,-2.35]])cone(b,.09*k,.22*k,.09*k,dx*k,y+dy*k,z+.03,metal,{r:[0,0,a],n:4})}
  else if(cut==='twist'){gem(b,.26*k,.32*k,.22*k,0,y,z,st,{g:glow});for(let i=0;i<10;i++){const a=i/10*Math.PI*2;ball(b,.08*k,.08*k,.08*k,Math.cos(a)*.24*k,y+Math.sin(a)*.24*k,z,i&1?metal:st)}}
  else{cyl(b,.42*k,.1*k,.42*k,0,y,z-.02,metal,{r:[Math.PI/2,0,0],n:10});gem(b,.32*k,.34*k,.24*k,0,y,z+.03,st,{g:glow})}};
 const trim=TRIM[r];
 if(ringSlot){const n=18,R=.34;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;box('chest',.135,.11,.15,Math.sin(a)*R,.9+Math.cos(a)*R,Math.sin(a)*.04,cut==='snake'&&i&1?shadeHex(metal,1.35):metal,{r:[0,0,-a]});if(trim&&!(i%3))box('chest',.05,.035,.165,Math.sin(a)*(R+.055),.9+Math.cos(a)*(R+.055),Math.sin(a)*.04,trim,{r:[0,0,-a]})}
  box('chest',.26,.12,.2,0,1.24,0,metal,{t:1.2});stone(1.4,.02,.72)}
 else{const n=17;for(let i=0;i<n;i++){const a=(i/(n-1))*2-1,x=a*.46,y=1.48-.62*(1-a*a);if(Math.abs(a)<.1)continue;box('chest',.095,.06,.07,x,y,-Math.abs(a)*.1,metal,{r:[0,0,Math.atan(a*2.6)+(i&1?.7:0)]})}
  ring('chest',.17,.17,.06,0,.85,0,metal);stone(.56,.03,1.05)}
 if(r>=2)for(const s of[-1,1])gem('chest',.09,.11,.08,s*(ringSlot?.3:.3),ringSlot?1.11:1.0,.09,TINT[r],{g:r>=4});
 if(r>=5)for(const[x,y]of ringSlot?[[-.52,1.36],[.52,1.3],[.3,1.62]]:[[-.46,.66],[.46,.6],[.34,.3]])gem('chest',.05,.13,.05,x,y,.05,TINT[r],{g:1});return out}

/* ================= the stand: the same pieces shown without a hero, for the card, the icons and drops ================= */
// Arm parts are swung down to hang beside the body, head parts are left off, and a plain shape wears it all.
export function standParts(a){const list=armorParts(a),D=BODY[a.cls]||BODY.paladin,base=(BASES[a.cls]||[]).includes(a.base)?a.base:DEFAULT_BASE[a.cls],c=PAL[base][4],out=[],m=maker(out);
 const robe=/^(silk|ward|myst|shroud|bonem|lichv|leafm|barkm)$/.test(base),dk=shadeHex(c,.62);
 m.box('chest',D.hw*1.5,.56,D.f-D.bk-.14,0,.92,(D.f+D.bk)/2,c,{t:1.12});m.box('hips',D.hw*1.46,.24,D.f-D.bk-.18,0,.54,(D.f+D.bk)/2,shadeHex(c,.85));
 if(robe)m.box('hips',D.hw*1.9,.42,D.f-D.bk-.08,0,.24,(D.f+D.bk)/2,dk,{t:.76});else m.both(s=>m.box(UL(s),.24,.34,.28,s*.18,.28,0,dk));
 m.cyl('chest',.3,.12,.3,0,1.24,0,'#2a2230',{n:8});m.both(s=>{m.box(UA(s),.26,.2,.22,s*.36,1.11,0,c);m.box(LA(s),.2,.17,.18,s*.58,1.11,0,dk)});
 for(const p of list)if(!p.head&&p.b!=='head')out.push(p);return out}
export const ARM_DOWN=1.28; // how far the stand's arms hang

/* ================= joining into meshes ================= */
export function makeArmorKit(THREE){
 const V=()=>new THREE.Vector3(),cache=new Map(),col=new THREE.Color(),M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler();
 // unit shapes, flat shaded: every face has its own corners
 function chamfer(c=.16){const P=[],a=.5,b=.5-c;const quad=(...v)=>{P.push(...v[0],...v[1],...v[2],...v[0],...v[2],...v[3])},tri=(...v)=>P.push(...v[0],...v[1],...v[2]);
  const pt=(axis,s,u,w)=>{const p=[0,0,0],j=(axis+1)%3,k=(axis+2)%3;p[axis]=s*a;p[j]=u*b;p[k]=w*b;return p};
  for(let ax=0;ax<3;ax++)for(const s of[-1,1]){const c4=[pt(ax,s,-1,-1),pt(ax,s,1,-1),pt(ax,s,1,1),pt(ax,s,-1,1)];quad(...(s>0?c4:c4.reverse()))}
  for(let ax=0;ax<3;ax++){const j=(ax+1)%3,k=(ax+2)%3;for(const sj of[-1,1])for(const sk of[-1,1]){const e=(end,f)=>{const p=[0,0,0];p[ax]=end*b;p[j]=sj*(f?a:b);p[k]=sk*(f?b:a);return p},v=[e(-1,1),e(1,1),e(1,0),e(-1,0)];quad(...(sj*sk>0?v.reverse():v))}}
  for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1]){const v=[[x*a,y*b,z*b],[x*b,y*a,z*b],[x*b,y*b,z*a]];tri(...(x*y*z>0?v:v.reverse()))}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));return g}
 function unit(k,n){const key=k+(n||'');let g=cache.get(key);if(g)return g;
  if(k==='box')g=chamfer();else{const src=k==='cyl'?new THREE.CylinderGeometry(.5,.5,1,n||8):k==='cone'?new THREE.ConeGeometry(.5,1,n||6):k==='gem'?new THREE.OctahedronGeometry(.5,0):k==='ring'?new THREE.TorusGeometry(.5,.16,5,10):new THREE.IcosahedronGeometry(.5,0);
   if(k==='cone'&&n===4)src.rotateY(Math.PI/4);if(k==='cyl'&&n===4)src.rotateY(Math.PI/4);const flat=src.index?src.toNonIndexed():src;g=new THREE.BufferGeometry();g.setAttribute('position',flat.attributes.position.clone());if(flat!==src)flat.dispose();src.dispose()}
  cache.set(key,g);return g}
 // one part as corners, in the frame it was written in
 function corners(p){const g=unit(p.k,p.n),src=g.attributes.position.array,out=new Float32Array(src.length),t=p.t==null?1:p.t,v=V();
  if(p.r)Q.setFromEuler(E.set(p.r[0],p.r[1],p.r[2]));
  for(let i=0;i<src.length;i+=3){let x=src[i],y=src[i+1],z=src[i+2];if(t!==1){const k=1+(t-1)*(y+.5);x*=k;if(p.k==='box'&&t<1)z*=1+(k-1)*.35}
   v.set(x*p.s[0],y*p.s[1],z*p.s[2]);if(p.r)v.applyQuaternion(Q);out[i]=v.x+p.p[0];out[i+1]=v.y+p.p[1];out[i+2]=v.z+p.p[2]}
  return out}
 // what the left hand holds is designed upright, facing front. In the hand, x points up, y ahead and z away from the body;
 // a shield faces away from the body, everything else faces ahead
 const HOLD={shield:new THREE.Matrix4().makeBasis(new THREE.Vector3(0,-.83,.56),new THREE.Vector3(1,0,0),new THREE.Vector3(0,.56,.83)).setPosition(0,.1,0),held:new THREE.Matrix4().makeBasis(new THREE.Vector3(0,0,1),new THREE.Vector3(1,0,0),new THREE.Vector3(0,1,0))};
 // an open book shows its cover: tipped toward the front
 HOLD.book=HOLD.held.clone().multiply(new THREE.Matrix4().makeTranslation(0,.1,.14)).multiply(new THREE.Matrix4().makeRotationX(1.0)).multiply(new THREE.Matrix4().makeTranslation(0,-.1,-.14));
 // parts -> one BufferGeometry. bind(name) -> {i: bone number, m: the bone's rest matrix}
 function join(parts,bind){let n=0;for(const p of parts)n+=unit(p.k,p.n).attributes.position.count;if(!n)return null;
  const P=new Float32Array(n*3),C=new Float32Array(n*3),SI=new Uint16Array(n*4),SW=new Float32Array(n*4),v=V(),hips=bind('hips'),chest=bind('chest');let o=0;
  for(const p of parts){const c=corners(p),B=p.b==='cape'?null:bind(p.b);if(p.b!=='cape'&&!B)continue;col.set(p.c);
   for(let i=0;i<c.length;i+=3,o++){v.set(c[i],c[i+1],c[i+2]);if(p.l&&B){if(B.name&&HOLD[p.l])v.applyMatrix4(HOLD[p.l]);v.applyMatrix4(B.m)}P[o*3]=v.x;P[o*3+1]=v.y;P[o*3+2]=v.z;C[o*3]=col.r;C[o*3+1]=col.g;C[o*3+2]=col.b;
    if(B){SI[o*4]=B.i;SW[o*4]=1}else{const w=Math.max(0,Math.min(1,(v.y-.4)/.7));SI[o*4]=chest.i;SI[o*4+1]=hips.i;SW[o*4]=w;SW[o*4+1]=1-w}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P.subarray(0,o*3),3));g.setAttribute('color',new THREE.BufferAttribute(C.subarray(0,o*3),3));g.setAttribute('skinIndex',new THREE.BufferAttribute(SI.subarray(0,o*4),4));g.setAttribute('skinWeight',new THREE.BufferAttribute(SW.subarray(0,o*4),4));g.computeVertexNormals();return g}
 // the same for ready-made models (the gear files): list of {geo, bone, matrix}. Keeps their texture.
 function joinModels(list,bind){let n=0;const flat=list.map(q=>{const g=q.geo.index?q.geo.toNonIndexed():q.geo.clone();n+=g.attributes.position.count;return g});
  const P=new Float32Array(n*3),N=new Float32Array(n*3),UV=new Float32Array(n*2),SI=new Uint16Array(n*4),SW=new Float32Array(n*4),v=V(),nm=new THREE.Matrix3();let o=0;
  list.forEach((q,k)=>{const g=flat[k],B=bind(q.bone),a=g.attributes.position,b=g.attributes.normal,u=g.attributes.uv;if(B){M4.multiplyMatrices(B.m,q.matrix);nm.getNormalMatrix(M4);
    for(let i=0;i<a.count;i++,o++){v.fromBufferAttribute(a,i).applyMatrix4(M4);P[o*3]=v.x;P[o*3+1]=v.y;P[o*3+2]=v.z;if(b){v.fromBufferAttribute(b,i).applyMatrix3(nm).normalize();N[o*3]=v.x;N[o*3+1]=v.y;N[o*3+2]=v.z}if(u){UV[o*2]=u.getX(i);UV[o*2+1]=u.getY(i)}SI[o*4]=B.i;SW[o*4]=1}}g.dispose()});
  if(!o)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P.subarray(0,o*3),3));g.setAttribute('normal',new THREE.BufferAttribute(N.subarray(0,o*3),3));g.setAttribute('uv',new THREE.BufferAttribute(UV.subarray(0,o*2),2));g.setAttribute('skinIndex',new THREE.BufferAttribute(SI.subarray(0,o*4),4));g.setAttribute('skinWeight',new THREE.BufferAttribute(SW.subarray(0,o*4),4));return g}
 // rest matrices of a loaded hero's skeleton, by the names used here ("upperarm.l")
 function bindOf(skeleton,clean){const map=new Map();return name=>{let q=map.get(name);if(q===undefined){const n=clean(name),i=skeleton.bones.findIndex(b=>b.name===n);q=i<0?null:{i,m:new THREE.Matrix4().copy(skeleton.boneInverses[i]).invert(),name};map.set(name,q)}return q}}
 // rest matrices for the stand: the arms hang down from the shoulders
 function standBind(bind){const down=new Map();for(const[s,side]of[[1,'l'],[-1,'r']]){const m=new THREE.Matrix4().makeTranslation(s*.21,1.11,0).multiply(new THREE.Matrix4().makeRotationZ(-s*ARM_DOWN)).multiply(new THREE.Matrix4().makeTranslation(-s*.21,-1.11,0));for(const b of['upperarm','lowerarm','wrist','hand','handslot'])down.set(b+'.'+side,m)}
  return name=>{const q=bind(name);if(!q)return q;const t=down.get(name);return t?{i:q.i,m:q.m,turn:t}:q}}
 function joinStand(parts,bind){// like join, but returns plain geometry with the stand's arm swing already applied
  const g=join(parts,n=>{const q=bind(n);return q?{i:0,m:q.m}:null});if(!g)return null;
  const P=g.attributes.position,N=g.attributes.normal,v=V(),nm=new THREE.Matrix3();let o=0;for(const p of parts){const q=bind(p.b==='cape'?'chest':p.b);if(!q)continue;const n=unit(p.k,p.n).attributes.position.count;if(q.turn){nm.getNormalMatrix(q.turn);for(let i=o;i<o+n;i++){v.fromBufferAttribute(P,i).applyMatrix4(q.turn);P.setXYZ(i,v.x,v.y,v.z);v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();N.setXYZ(i,v.x,v.y,v.z)}}o+=n}
  g.deleteAttribute('skinIndex');g.deleteAttribute('skinWeight');return g}
 return{unit,corners,join,joinModels,bindOf,standBind,joinStand}}
