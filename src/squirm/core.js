// core.js - canvas, GL program, mesh builders, models
// Classic script: top-level const/let/function share one global scope,
// so load order matters. See games/squirm-modular.html.
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const L=[0.4,0.8,0.45];
function mesh(tris,center){const v=[];
 for(const[a,b,c,col]of tris){
  const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
  let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=Math.hypot(...n)||1;n=n.map(k=>k/l);
  const ce=[(a[0]+b[0]+c[0])/3-center[0],(a[1]+b[1]+c[1])/3-center[1],(a[2]+b[2]+c[2])/3-center[2]];
  if(n[0]*ce[0]+n[1]*ce[1]+n[2]*ce[2]<0)n=n.map(k=>-k);
  const s=0.45+0.6*Math.max(0,n[0]*L[0]+n[1]*L[1]+n[2]*L[2]);
  for(const p of[a,b,c])v.push(...p,col[0]*s,col[1]*s,col[2]*s);}
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
 return{buf,n:v.length/6}}
const jit=(c,j=0.06)=>c.map(k=>k*(1-j+rnd()*j*2));
function sphere(rx,ry,rz,col,seg=8,rings=6){const t=[];
 const P=(i,j)=>{const th=j/rings*Math.PI,ph=i/seg*Math.PI*2;return[rx*Math.sin(th)*Math.cos(ph),ry*Math.cos(th),rz*Math.sin(th)*Math.sin(ph)]};
 for(let j=0;j<rings;j++)for(let i=0;i<seg;i++){const c=jit(col);
  t.push([P(i,j),P(i+1,j),P(i+1,j+1),c],[P(i,j),P(i+1,j+1),P(i,j+1),c]);}
 return mesh(t,[0,0,0])}
function box(w,h,d,col){const P=i=>[(i&1?w:-w)/2,(i&2?h:-h)/2,(i&4?d:-d)/2],t=[];
 for(const f of[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]]){const c=jit(col);
  t.push([P(f[0]),P(f[1]),P(f[2]),c],[P(f[0]),P(f[2]),P(f[3]),c]);}
 return mesh(t,[0,0,0])}

const M={
 seg:sphere(0.48,0.36,0.48,[1,0.55,0.62]),head:sphere(0.6,0.55,0.6,[1,0.6,0.66],10,7),
 eye:sphere(0.17,0.2,0.1,[1,1,1]),pupil:sphere(0.07,0.08,0.05,[0.05,0.05,0.05]),
 limb:box(0.16,0.6,0.16,[1,0.5,0.58]),shoe:box(0.26,0.18,0.42,[0.5,0.25,0.1]),glove:sphere(0.17,0.17,0.17,[1,1,1],6,4),
 band:box(1.0,0.14,1.0,[0.96,0.94,0.85]),lid:box(0.38,0.1,0.18,[0.95,0.5,0.58]),
 gun:box(0.22,0.26,0.9,[0.3,0.7,0.25]),gunTip:box(0.3,0.3,0.15,[0.9,0.8,0.2]),
 trunk:box(0.6,3,0.6,[0.45,0.28,0.15]),leaves:sphere(1.9,2.3,1.9,[0.18,0.55,0.2],6,4),
 deadLeaves:sphere(1.7,1.6,1.7,[0.35,0.33,0.2],5,4),
 shroomCap:sphere(1.3,0.6,1.3,[0.9,0.15,0.15],8,4),stalk:box(0.5,1.2,0.5,[0.95,0.92,0.82]),spot:sphere(0.2,0.12,0.2,[1,1,1],5,3),
 glowCap:sphere(1.3,0.6,1.3,[0.3,0.9,0.9],8,4),
 rock:sphere(1,0.7,0.9,[0.55,0.55,0.6],5,3),can:box(1.2,2,1.2,[0.8,0.2,0.2]),
 cap:sphere(0.42,0.42,0.1,[1,0.82,0.1],10,4),heart:sphere(0.35,0.35,0.35,[1,0.2,0.35],6,4),
 ammo:box(0.5,0.4,0.5,[0.3,0.75,0.3]),pea:sphere(0.14,0.14,0.14,[0.5,1,0.3],5,3),
 stink:sphere(0.35,0.35,0.35,[0.6,0.8,0.1],6,4),
 bug:sphere(0.7,0.45,0.85,[0.35,0.15,0.5],8,5),bugHead:sphere(0.35,0.3,0.3,[0.2,0.1,0.3],6,4),ant:box(0.06,0.5,0.06,[0.1,0.1,0.1]),
 wasp:sphere(0.4,0.35,0.6,[1,0.8,0.1],6,4),wing:box(0.8,0.04,0.35,[0.85,0.95,1]),stinger:box(0.08,0.08,0.4,[0.1,0.1,0.1]),
 toad:sphere(1.1,0.85,1.0,[0.4,0.6,0.2],9,6),toadEye:sphere(0.28,0.28,0.28,[1,1,0.8],6,5),toadLid:box(0.62,0.16,0.4,[0.33,0.5,0.15]),
 baron:sphere(2.4,1.6,2.8,[0.35,0.4,0.15],10,6),baronHead:sphere(1.1,0.9,1,[0.25,0.3,0.1],8,5),
 crown:box(1.2,0.5,1.2,[1,0.85,0.1]),monocle:sphere(0.35,0.35,0.06,[0.8,0.9,1],8,4),
 flash:sphere(0.3,0.3,0.3,[1,1,0.6],5,3),
};
