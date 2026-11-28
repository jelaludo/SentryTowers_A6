import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
export const LAYOUT={centres:[-24,24],bridgeLength:20,bridgeUnderside:7.5,bridgeFloor:7.9,portHeight:9.7,sentryHeight:35.6,platformHeight:32,platformThickness:.18,padRadius:2.2,cradleHeight:3.6,defenseDepressionMax:70,supportOpening:19};
export function buildColonyModule(kind,lod){
 const root=new T.Group();root.name='ROOT';root.userData={family:'dome_colony',module:kind,lod,damage_level:0};
 const isBridge=kind.startsWith('bridge'),clearRole=['biosphere','habitat','research'].includes(kind),half=kind==='bridge_long'?26:10;
 const bins=new Map(),n=[64,32,16][lod],fine=lod===0,far=lod===2;
 const mat=new T.MeshStandardMaterial({name:'COLONY_PALETTE',vertexColors:true,roughness:.65,metalness:.25});
 const glass=new T.MeshStandardMaterial({name:'COLONY_GLASS',color:0x9cdce0,transparent:true,opacity:.18,roughness:.18,metalness:.05,side:T.DoubleSide,depthWrite:false});
 const C={white:0xd8ddd7,dark:0x293c46,steel:0x718994,amber:0xe9b250,green:0x478354,cyan:0x6dc9d3};
 function add(g,c,p=[0,0,0],rot=[0,0,0],key='BODY'){g.rotateX(rot[0]);g.rotateY(rot[1]);g.rotateZ(rot[2]);g.translate(...p);const a=new Float32Array(g.attributes.position.count*3),color=new T.Color(c);for(let i=0;i<a.length;i+=3)color.toArray(a,i);g.setAttribute('color',new T.BufferAttribute(a,3));if(!bins.has(key))bins.set(key,[]);bins.get(key).push(g);}
 const box=(s,p,c,key='BODY')=>add(new T.BoxGeometry(...s),c,p,[0,0,0],key);
 const cyl=(r,h,p,c,seg=n,key='BODY')=>add(new T.CylinderGeometry(r,r,h,seg),c,p,[0,0,0],key);
 function beam(a,b,r,c){const u=new T.Vector3(...a),v=new T.Vector3(...b),d=v.clone().sub(u),g=new T.CylinderGeometry(r,r,d.length(),fine?8:4);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));add(g,c,u.add(v).multiplyScalar(.5).toArray());}
 function socket(name,p,normal,role){const o=new T.Object3D();o.name=name;o.position.set(...p);o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(...normal));o.userData={role,normal};root.add(o);}
 function ring(r,y,c){add(new T.TorusGeometry(r,fine?.095:.1,far?3:4,n),c,[0,y,0],[Math.PI/2,0,0]);}
 if(isBridge){
  box([half*2,.4,4.4],[0,7.7,0],C.white);
  // Columns stand on their feet (0.3–7.5 m) rather than sharing the feet's ground face.
  for(const x of (half===10?[-10,10]:[-26,-10,10,26])){box([1,7.2,1],[x,3.9,0],C.steel);box([2,.3,2],[x,.15,0],C.dark);}
  for(const z of [-2,2])box([half*2,1.1,.18],[0,8.45,z],C.white);
  for(const x of (half===10?[-10,-5,0,5,10]:[-26,-18,-10,0,10,18,26])){for(let i=0;i<8;i++){const a=i*Math.PI/8,b=(i+1)*Math.PI/8;beam([x,8.8+2*Math.sin(a),2*Math.cos(a)],[x,8.8+2*Math.sin(b),2*Math.cos(b)],.1,C.steel);}}
  const pos=[];for(let i=0;i<n/2;i++){const a=i*Math.PI/(n/2),b=(i+1)*Math.PI/(n/2);const p=[[-half,8.8+2*Math.sin(a),2*Math.cos(a)],[half,8.8+2*Math.sin(a),2*Math.cos(a)],[-half,8.8+2*Math.sin(b),2*Math.cos(b)],[half,8.8+2*Math.sin(b),2*Math.cos(b)]];for(const j of [0,1,2,1,3,2])pos.push(...p[j]);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();add(g,far?C.cyan:C.white,[0,0,0],[0,0,0],far?'BODY':'GLASS');
  socket('SOCKET_LINK_W',[-half,9.7,0],[-1,0,0],'hallway');socket('SOCKET_LINK_E',[half,9.7,0],[1,0,0],'hallway');
 }else{
  // Cylinder whose top is only the ring outside `opening`; the part seated in the opening forms the rest of the top, so upward faces never stack (1–3 cm stacks z-fought at range).
  function openTopCyl(r,h,y,opening,c){add(new T.CylinderGeometry(r,r,h,n,1,true),c,[0,y,0]);add(new T.CircleGeometry(r,n),c,[0,y-h/2,0],[Math.PI/2,0,0]);add(new T.RingGeometry(opening,r,n),c,[0,y+h/2,0],[-Math.PI/2,0,0]);}
  const roleAccent={habitat:0xe5b878,research:0x71bbd4,power:0xeb964e,logistics:0xa2b68c}[kind];
  if(roleAccent)openTopCyl(14.6,1.2,.6,14.35,C.dark);else cyl(14.6,1.2,[0,.6,0],C.dark);
  cyl(14.2,.2,[0,1.3,0],C.white);ring(14.25,1.44,C.steel);
  cyl(2.4,12,[0,7.4,0],C.white);cyl(2.55,.3,[0,11.9,0],C.dark);
  // A slim mast carries a thin deck; a yawing fork tilts the whole canonical sentry.
  cyl(3,.3,[0,13.35,0],C.dark);
  cyl(.65,18.5,[0,22.65,0],C.white);
  cyl(.83,.24,[0,13.6,0],C.steel);cyl(.83,.24,[0,31.7,0],C.steel);
  openTopCyl(LAYOUT.padRadius,LAYOUT.platformThickness,LAYOUT.platformHeight-LAYOUT.platformThickness/2,1.95,C.dark);
  // The deck top is one flush layer at 32 m: a steel bearing disc fills the pad opening and eight radial amber strips are inlaid in it, so nothing stacks and no rim rises into the firing path. Strips sit 1 cm off their bearing line so opposite strips share no edge line (collinear edges triangulated into zero-area slivers).
  const disc=new T.Shape(Array.from({length:n},(_,i)=>{const a=i/n*(Math.PI*2);return new T.Vector2(1.95*Math.cos(a),1.95*Math.sin(a));}));
  for(let i=0;i<8;i++){const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a),strip=[[-.11,-.05],[.11,-.05],[.11,.07],[-.11,.07]].map(([u,v])=>new T.Vector2((1.8+u)*c-v*s,(1.8+u)*s+v*c));add(new T.ShapeGeometry(new T.Shape(strip)),C.amber,[0,LAYOUT.platformHeight,0],[-Math.PI/2,0,0]);disc.holes.push(new T.Path(strip));}
  add(new T.ShapeGeometry(disc),C.steel,[0,LAYOUT.platformHeight,0],[-Math.PI/2,0,0]);
  const yaw=new T.Group();yaw.name='MOUNT_YAW';yaw.position.y=32;root.add(yaw);
  const cradle=new T.Group();cradle.name='CRADLE_PITCH';cradle.position.y=3.6;yaw.add(cradle);
  yaw.userData={role:far?'lookup_only':'engine_pivot',axis:'+Y',range_deg:[-180,180]};
  cradle.userData={role:far?'lookup_only':'engine_pivot',axis:'+X',depression_range_deg:[0,70]};
  for(const x of [-1.35,1.35]){box([.22,3.6,.38],[x,1.8,0],C.steel,'FORK');box([.36,.5,.6],[x,3.6,0],C.amber,'FORK');}
  // Fork base spans between the arms and the tray plate between the rails, so no faces are shared.
  box([2.48,.18,.7],[0,.1,0],C.steel,'FORK');
  box([2.08,.14,2.4],[0,-.1,0],C.dark,'CRADLE');
  for(const x of [-1.12,1.12])box([.16,.24,2.4],[x,.05,0],C.steel,'CRADLE');
  socket('SOCKET_SENTRY_00',[0,0,0],[0,1,0],'sentry');
  cradle.add(root.getObjectByName('SOCKET_SENTRY_00'));
  if(far){for(const key of ['FORK','CRADLE']){for(const g of bins.get(key)){g.translate(0,key==='FORK'?32:35.6,0);bins.get('BODY').push(g);}bins.delete(key);}}
  // Ring grid omits four broad port openings; capped unused ports are optional scene parts.
  const ys=far?[1.4,3.5,7.5,11.9,12.6,13.15]:[1.4,3.5,5.5,7.5,9,10.5,11.9,12.6,13.15],r=y=>14*Math.sqrt(1-((y-1.4)/12)**2),verts=[];
  for(let j=0;j<ys.length-1;j++)for(let i=0;i<n;i++){
   const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n,mid=(a+b)/2;
   const port=Math.abs(Math.sin(2*mid))<.4;
   if(ys[j]>=7.5&&ys[j+1]<=11.9&&port)continue;
   const p=[[r(ys[j])*Math.cos(a),ys[j],r(ys[j])*Math.sin(a)],[r(ys[j])*Math.cos(b),ys[j],r(ys[j])*Math.sin(b)],[r(ys[j+1])*Math.cos(a),ys[j+1],r(ys[j+1])*Math.sin(a)],[r(ys[j+1])*Math.cos(b),ys[j+1],r(ys[j+1])*Math.sin(b)]];
   for(const v of [0,2,1,1,2,3])verts.push(...p[v]);
  }
  const shell=new T.BufferGeometry();shell.setAttribute('position',new T.Float32BufferAttribute(verts,3));shell.computeVertexNormals();add(shell,clearRole&&far?0x77a6a5:C.white,[0,0,0],[0,0,0],far?'BODY':'SHELL');
  for(let i=0;i<(far?8:16);i++){const a=(i+.5)*2*Math.PI/(far?8:16);for(let j=0;j<ys.length-1;j++)beam([r(ys[j])*Math.cos(a),ys[j],r(ys[j])*Math.sin(a)],[r(ys[j+1])*Math.cos(a),ys[j+1],r(ys[j+1])*Math.sin(a)],fine?.12:.1,C.steel);}
  for(const y of [3.5,11.9,12.6])ring(r(y)+.035,y,C.steel);
  for(const [id,dx,dz] of [['E',1,0],['W',-1,0],['N',0,1],['S',0,-1]]){
   const width=dx?[7,.4,4.4]:[4.4,.4,7];box(width,[dx*10.5,7.7,dz*10.5],C.dark);
   // Side walls stand between the floor top (7.9 m) and roof underside (11.69 m); the old 1 cm overlap with the roof top z-fought.
   for(const t of [-2.05,2.05])box(dx?[7,3.79,.22]:[.22,3.79,7],[dx*10.5+(dz?t:0),9.795,dz*10.5+(dx?t:0)],C.white);
   box(dx?[7,.22,4.4]:[4.4,.22,7],[dx*10.5,11.8,dz*10.5],C.white);
   socket('SOCKET_LINK_'+id,[dx*14,9.7,dz*14],[dx,0,dz],'hallway');
   if(!far)box(dx?[.12,3.7,3.8]:[3.8,3.7,.12],[dx*14.15,9.8,dz*14.15],C.dark,'PORT_CAP_'+id);
   // Mezzanine walkways join the central lift core to each port floor, ending at its inner edge (7 m) so the shared 7.9 m walking surface is never coplanar.
   if(!far)box(dx?[5,.2,2.4]:[2.4,.2,5],[dx*4.5,7.8,dz*4.5],C.steel);
  }
  if(roleAccent){cyl(14.35,.16,[0,1.15,0],roleAccent);for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;box([.65,.8,.65],[12.9*Math.cos(a),2,12.9*Math.sin(a)],roleAccent);}}
  if(!far){
   box([1.5,4.9,.2],[0,3.75,2.48],C.dark);box([1.5,.14,.2],[0,6.4,2.6],C.cyan);
   if(kind==='biosphere'||kind==='fabrication')for(const x of [-8,-5,5,8])for(const z of [-6,-3,3,6]){if(kind==='biosphere'){box([2,.55,2],[x,1.75,z],C.white);box([1.8,.12,1.8],[x,2.08,z],C.dark);for(let k=0;k<(fine?4:2);k++)add(new T.IcosahedronGeometry(.55,0),C.green,[x+(k%2-.5)*.7,2.55,z+(Math.floor(k/2)-.5)*.7]);}else{box([2,1.3,1.6],[x,2,z],C.steel);box([1.6,.12,1.3],[x,2.72,z],C.amber);}}
   if(kind==='habitat'){
    for(const x of [-7,7])for(const z of [-5,5])for(const floor of [0,1]){const y=2.5+floor*2.55;box([4,2.2,3.4],[x,y,z],C.white);box([3.5,1.1,.06],[x,y+.05,z+1.73],C.amber);box([3.5,1.1,.06],[x,y+.05,z-1.73],C.cyan);box([4.3,.12,3.7],[x,y-1.1,z],C.steel);if(fine)for(const dx of [-1,0,1])box([.06,1.1,.09],[x+dx,y+.05,z+1.805],C.dark);}
   }
   if(kind==='research'){
    for(const x of [-7,7])for(const z of [-5,5]){cyl(1.9,.3,[x,1.6,z],C.white,16);cyl(.9,2.4,[x,2.95,z],C.cyan,12);cyl(1.1,.18,[x,4.2,z],C.steel,12);box([2.6,1.0,.9],[x,2,z+2.8],C.white);box([2.2,.65,.12],[x,2.85,z+2.75],C.dark);if(fine)for(const k of [-.6,.6])cyl(.2,.4,[x+k,2.85,z+2.8],C.amber,8);}
   }
   if(kind==='power'){
    for(const x of [-7,7])for(const z of [-5,5]){cyl(1.5,3.6,[x,3.2,z],C.steel,16);cyl(1.6,.22,[x,5.1,z],C.amber,16);for(let k=0;k<(fine?8:4);k++)box([3.4,.12,3.4],[x,2+k*(fine?.35:.7),z],C.dark);box([1.2,1.4,1.2],[x+2.1,2.1,z],C.white);}
   }
   if(kind==='logistics'){
    for(const x of [-7,7])for(const z of [-6,-3,3,6]){box([3,.16,2.3],[x,1.55,z],C.steel);// Crate segments end at the dark bands, so band tops and ends never lie 2–3 cm over a crate face.
    for(const y of [2.1,3.25]){const c=y<3?C.white:C.amber;box([1.54,1,1.9],[x,y,z],c);for(const s of [-1,1]){box([.37,1,1.9],[x+s*1.115,y,z],c);box([.16,1.04,1.96],[x+s*.85,y,z],C.dark);}}}
   }
   // Studs sit half a step off the port axes, clear of the hallway end columns that stand at 13.5–14.5 m.
   if(fine)for(let i=0;i<32;i++){const a=(i+.5)*Math.PI/16;box([.2,.16,.3],[13.6*Math.cos(a),1.5,13.6*Math.sin(a)],C.amber);}
  }
 }
 for(const [key,list] of bins){const g=mergeGeometries(list.map(x=>{x.deleteAttribute('uv');return x.index?x.toNonIndexed():x;}),false);g.deleteAttribute('uv');const m=new T.Mesh(mergeVertices(g),key==='GLASS'||(key==='SHELL'&&clearRole)?glass:mat);m.name=key;if(key==='FORK')root.getObjectByName('MOUNT_YAW').add(m);else if(key==='CRADLE')root.getObjectByName('CRADLE_PITCH').add(m);else root.add(m);for(const p of list)p.dispose();}
 // Stable named semantic placeholders in static tier.
 for(const name of ['BODY',...(isBridge?['GLASS']:['FORK','CRADLE','SHELL','PORT_CAP_E','PORT_CAP_W','PORT_CAP_N','PORT_CAP_S'])])if(!root.getObjectByName(name)){const o=new T.Object3D();o.name=name;if(name==='FORK')root.getObjectByName('MOUNT_YAW').add(o);else if(name==='CRADLE')root.getObjectByName('CRADLE_PITCH').add(o);else root.add(o);}
 return root;
}
