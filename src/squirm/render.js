// render.js - matrices and the draw helpers
// Classic script: top-level const/let/function share one global scope,
// so load order matters. See games/squirm-modular.html.
function persp(f,a,n,r){return[f/a,0,0,0,0,f,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0]}
function lookAt(e,t){let z=[e[0]-t[0],e[1]-t[1],e[2]-t[2]];let l=Math.hypot(...z);z=z.map(k=>k/l);
 let x=[z[2],0,-z[0]];l=Math.hypot(...x);x=x.map(k=>k/l);const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];
 return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]),-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]),-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]),1]}
function draw(m,x,y,z,yaw=0,s=1,sy=1){const c=Math.cos(yaw)*s,sn=Math.sin(yaw)*s;
 gl.uniformMatrix4fv(uM,false,[c,0,-sn,0,0,s*sy,0,0,sn,0,c,0,x,y,z,1]);
 gl.bindBuffer(gl.ARRAY_BUFFER,m.buf);gl.vertexAttribPointer(aP,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(aC,3,gl.FLOAT,false,24,12);
 gl.drawArrays(gl.TRIANGLES,0,m.n)}
function part(m,o,ox,oy,oz,s=1,sy=1){const c=Math.cos(o.yaw),sn=Math.sin(o.yaw),S=o.s||1;
 draw(m,o.x+(ox*c+oz*sn)*S,o.y+oy*S,o.z+(-ox*sn+oz*c)*S,o.yaw,s*S,sy)}
