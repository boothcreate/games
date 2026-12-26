// 4.4: the models of the monk's two new relic weapons, made here from simple shapes (the others come from gear/monk.glb).
// Each piece is one mesh named like the file's pieces: "r_<relic>|<bone>", in that bone's own space.
import * as THREE from 'three';
import {mergeGeometries} from './lib/BufferGeometryUtils.js';
const nz=g=>{const a=g.index?g.toNonIndexed():g;a.deleteAttribute('uv');return a};
const SH={box:nz(new THREE.BoxGeometry(1,1,1)),cyl:nz(new THREE.CylinderGeometry(.5,.5,1,8)),gem:nz(new THREE.OctahedronGeometry(.5)),cone:nz(new THREE.ConeGeometry(.5,1,4)),ring:nz(new THREE.TorusGeometry(.5,.09,5,14)),ball:nz(new THREE.IcosahedronGeometry(.5,1))};
const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.2,flatShading:true});
mat.onBeforeCompile=s=>{s.vertexShader='attribute float aG;varying float vG;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvG=aG;');s.fragmentShader='varying float vG;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vColor.rgb*vG*.8;')};
mat.customProgramCacheKey=()=>'monkrel';
function piece(name,build){const L=[],M=new THREE.Matrix4(),Q=new THREE.Quaternion(),C=new THREE.Color();
 build((k,col,x,y,z,sx,sy,sz,o={})=>{const g=SH[k].clone();M.compose(new THREE.Vector3(x,y,z),Q.setFromEuler(new THREE.Euler(o.rx||0,o.ry||0,o.rz||0)),new THREE.Vector3(sx,sy,sz));g.applyMatrix4(M);const n=g.attributes.position.count,c=new Float32Array(n*3);C.set(col);for(let i=0;i<n;i++){c[i*3]=C.r;c[i*3+1]=C.g;c[i*3+2]=C.b}g.setAttribute('color',new THREE.BufferAttribute(c,3));g.setAttribute('aG',new THREE.BufferAttribute(new Float32Array(n).fill(o.g||0),1));L.push(g)});
 const g=mergeGeometries(L);for(const q of L)q.dispose();const m=new THREE.Mesh(g,mat);m.name=name.replace('|','_');m.userData.name=name;return m}
// three storm blades over a dark gauntlet, a spark caught between them
const claw=s=>a=>{const B='#1e2c5c',S='#c8dcff',E='#6ab8ff';
 a('box',B,0,.17,0,.36,.16,.32);a('box','#e8b84a',0,.26,0,.38,.04,.34);a('box','#2f4688',0,.31,.02,.32,.1,.28);
 for(const[i,x,h,r]of[[0,-.13,.52,.2],[1,0,.66,0],[2,.13,.52,-.2]]){a('cone',S,x*1.35,.36+h/2,.03,.13,h,.07,{rz:r});a('cone',E,x*1.35+(i-1)*.01,.36+h/2-.02,.03,.055,h*.98,.1,{rz:r,g:1})}
 a('gem','#fff6b0',0,.31,.18,.12,.14,.07,{g:1});for(const y of[.42,.56])a('box','#d8f0ff',s*.05*(y>.5?-1:1),y,.09,.16,.025,.025,{rz:y>.5?.6:-.6,g:1})};
// a long dark staff: at each end a bell of rings, one inside the other, like a sound going out
const staff=a=>{const W='#3a2a56',V='#8a62d8',L='#dcc4ff';a('cyl',W,0,.05,0,.085,2.05,.085);for(const y of[-.55,-.2,.2,.55])a('cyl','#e0b850',0,y+.05,0,.12,.05,.12);
 for(const s of[-1,1]){const y=.05+s*1.02;a('gem',L,0,y+s*.02,0,.17,.34,.17,{g:.7});for(const[d,r,c,g]of[[-.04,.46,V,.15],[-.17,.34,'#a27ae8',.35],[-.28,.23,L,.6]])a('ring',c,0,y+s*d,0,r,r,.42,{rx:Math.PI/2,g});a('cone',V,0,y+s*.24,0,.12,.26,.12,{rx:s<0?Math.PI:0,g:.3})}
 for(let i=0;i<6;i++){const t=i*1.05;a('box',L,Math.cos(t)*.055,-.35+i*.16,Math.sin(t)*.055,.03,.12,.03,{ry:-t,rz:.4,g:.8})}};
export const MONK_REL=['r_thunderclaw','r_longecho'];
export const monkRelics=()=>[piece('r_thunderclaw|hand.l',claw(1)),piece('r_thunderclaw|hand.r',claw(-1)),piece('r_longecho|handslot.r',staff)];
