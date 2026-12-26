// Gloomdelve 4.0: finishers and spells that grow, in 3D. What they look like is decided in ../index.html (cmbEmit);
// this file turns its five shapes into the shared instanced batches, and picks the hero's attack clip for each step of a combo.
export function makeCombat({X,Z,U,api,ring,disk,glow,cube,line,pCmb}){
 // lines are solid colour so they read on a bright floor; they fade by getting thinner
 const bar=(x1,y1,h1,x2,y2,h2,w,c,a)=>line(pCmb,X(x1),.1+h1*U,Z(y1),X(x2),.1+h2*U,Z(y2),w*U*(.25+.75*a),c,1);
 const D={
  ring:(x,y,r,c,a,h)=>{const n=Math.max(12,Math.min(32,Math.ceil(r*.8))),q=Math.PI*2/n,H=h||0;for(let i=0;i<n;i++)bar(x+Math.cos(i*q)*r,y+Math.sin(i*q)*r,H,x+Math.cos((i+1)*q)*r,y+Math.sin((i+1)*q)*r,H,1.1,c,a)},
  disk:(x,y,r,c,a)=>disk(x,y,r,c,a*.8,.078),
  line:bar,
  dot:(x,y,h,s,c,a)=>cube(X(x),.1+h*U,Z(y),s*U*(.45+.55*a),c),
  glow:(x,y,r,c,a)=>glow(x,y,r,c,a)};
 const P1='Unarmed_Melee_Attack_Punch_A',P2='Unarmed_Melee_Attack_Punch_B',KICK='Unarmed_Melee_Attack_Kick',CHOP='1H_Melee_Attack_Chop',DIAG='1H_Melee_Attack_Slice_Diagonal',FLAT='1H_Melee_Attack_Slice_Horizontal',
  CHOP2='2H_Melee_Attack_Chop',SLICE2='2H_Melee_Attack_Slice',SPIN='2H_Melee_Attack_Spin',DS='Dualwield_Melee_Attack_Slice',DC='Dualwield_Melee_Attack_Chop',STAB='Dualwield_Melee_Attack_Stab',CAST='Spellcast_Shoot',RAISE='Spellcast_Raise';
 // weapon kind -> [the clips of the ordinary swings, the finisher's clip]
 const CLIP={wraps:[[P1,P2],KICK],fistb:[[P1,P2,STAB],DS],qstaff:[[SLICE2,CHOP2],STAB],wstaff:[[CAST],RAISE],whip:[[FLAT,DIAG],CHOP],scepter:[[CAST],RAISE],sickle:[[DIAG,CHOP],FLAT],bwand:[[CAST],RAISE],skstaff:[[CAST],RAISE],
  sword:[[DIAG,FLAT],SLICE2],mace:[[DIAG,CHOP],CHOP2],axe:[[SLICE2,DIAG],CHOP2],greatsword:[[SLICE2,CHOP2],SPIN],staff:[[CAST],RAISE],wand:[[CAST],CAST],bow:[['Bow_Shoot'],'Bow_Shoot'],xbow:[['1H_Ranged_Shoot'],'1H_Ranged_Shoot'],
  scythe:[[SLICE2,DIAG],SPIN],orb:[[CAST],RAISE],daggers:[[DS,STAB],DC],taxe:[[DC,CHOP],CHOP2]};
 const SPEED=[1,.86,.94,.9];
 return{D,CLIP,
  // one call a frame: true when the hero swung, so the caller does not play a clip of its own
  swing(v,p){if(v.cbN===p.cbN)return false;v.cbN=p.cbN;const q=CLIP[v.wk];if(!q)return false;
   if(p.cbF){v.busy=0;v.once(q[1],Math.min(.8,Math.max(.34,p.atkCD*1.15)))}else if(!(v.busy>.2))v.once(q[0][p.cbS%q[0].length],Math.min(.72,Math.max(.2,p.atkCD*.95*SPEED[p.cbS%4])));return true},
  frame(Rn,t){api.cmbEmit(D,t)}}}
