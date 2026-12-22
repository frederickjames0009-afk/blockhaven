// main.js - input, game state, the frame loop
// Classic script: top-level const/let/function share one global scope,
// so load order matters. See games/squirm-modular.html.
let last=performance.now();
function frame(t){const dt=Math.min((t-last)/1000,0.05);last=t;time+=dt;if(started&&!sceneQ)update(dt);if(LV)render();requestAnimationFrame(frame)}
function update(dt){
 const fx=Math.sin(camYaw),fz=Math.cos(camYaw),rx=-Math.cos(camYaw),rz=Math.sin(camYaw);
 const iz=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0),ix=(keys.KeyD?1:0)-(keys.KeyA?1:0);
 if(keys.ArrowLeft)camYaw+=2.2*dt;if(keys.ArrowRight)camYaw-=2.2*dt;
 let mx=fx*iz+rx*ix,mz=fz*iz+rz*ix;const ml=Math.hypot(mx,mz);
 if(ml>0){mx/=ml;mz/=ml;pl.x+=mx*6.5*dt;pl.z+=mz*6.5*dt;
  if(pl.fire<=0){let d=Math.atan2(mx,mz)-pl.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));pl.yaw+=d*Math.min(1,12*dt)}pl.walk+=dt*12}else pl.walk*=0.9;
 if(keys.Space&&pl.g){pl.vy=10;pl.g=false;pl.squash=1.3;beep(220,0.18,'square',0.05,300)}
 pl.vy-=26*dt;pl.y+=pl.vy*dt;const gh=H(pl.x,pl.z);
 if(pl.y<=gh){if(!pl.g&&pl.vy<-8)pl.squash=0.7;pl.y=gh;pl.vy=0;pl.g=true}else pl.g=false;
 pl.squash+=(1-pl.squash)*Math.min(1,10*dt);
 if(pl.y<WATER-0.3)respawn("Glub. Worms can't swim. Who knew? Oh right. EVERYONE.");
 if(pl.inv>0)pl.inv-=dt;if(pl.fire>0)pl.fire-=dt;if(pl.flash>0)pl.flash-=dt;if(shake>0)shake-=dt;
 if(pl.reload>0){pl.reload-=dt;if(pl.reload<=0){const n=Math.min(pl.clip-pl.ammo,pl.reserve);pl.ammo+=n;pl.reserve-=n;hud()}}
 if(mouseDown&&G.hasGun)shoot();
 for(const c of caps)if(!c.got&&Math.hypot(pl.x-c.x,pl.z-c.z)<1.3&&Math.abs(pl.y-H(c.x,c.z))<2){
  c.got=true;pl.caps++;G.levCaps++;[660,880,1320].forEach((f,i)=>setTimeout(()=>beep(f,0.1,'square',0.05),i*70));say('Squirm',pick(Q.cap),2.5);hud()}
 for(const p of pickups)if(!p.got&&Math.hypot(pl.x-p.x,pl.z-p.z)<1.3){
  if(p.k=='heart'&&pl.hp<pl.max){p.got=true;pl.hp=Math.min(pl.max,pl.hp+2);beep(520,0.2,'triangle',0.08,300)}
  if(p.k=='ammo'&&G.hasGun){p.got=true;pl.reserve+=18;beep(400,0.15,'square',0.05,200)}hud()}
 const hitE=(e,dmg=1)=>{e.hp-=dmg;e.hit=0.12;beep(260,0.06,'square',0.04)};
 for(const p of peas){p.t-=dt;p.x+=p.v[0]*dt;p.y+=p.v[1]*dt;p.z+=p.v[2]*dt;if(p.y<H(p.x,p.z))p.t=0;
  for(const b of bugs)if(!b.dead&&p.t>0&&Math.hypot(p.x-b.x,p.y-b.y-0.5,p.z-b.z)<1.1){hitE(b);p.t=0}
  for(const w of wasps)if(!w.dead&&p.t>0&&Math.hypot(p.x-w.x,p.y-w.y,p.z-w.z)<1){hitE(w);p.t=0}
  const B=G.boss;if(B&&B.hp>0&&p.t>0&&Math.hypot(p.x-B.x,p.y-B.y-1.8,p.z-B.z)<2.8){hitE(B);p.t=0;hud()}}
 peas=peas.filter(p=>p.t>0);
 for(const b of bugs){if(b.hit>0)b.hit-=dt;
  if(b.dead){b.dead-=dt;if(b.dead<=0){const[x,z]=place(15,28);Object.assign(b,{x,z,dead:0,hp:2})}continue}
  if(b.hp<=0){b.dead=8;G.kills++;killFx(b);say('Squirm',pick(Q.kill),2);hud();continue}
  const dx=pl.x-b.x,dz=pl.z-b.z,d=Math.hypot(dx,dz);
  if(d<11){b.dir=Math.atan2(dx,dz);b.x+=dx/d*3.4*dt;b.z+=dz/d*3.4*dt}
  else{b.t-=dt;if(b.t<0){b.dir=rnd()*6.28;b.t=1+rnd()*2}b.x+=Math.sin(b.dir)*1.5*dt;b.z+=Math.cos(b.dir)*1.5*dt;if(Math.hypot(b.x,b.z)>29||H(b.x,b.z)<WATER+0.6)b.dir+=Math.PI}
  b.y=H(b.x,b.z);
  if(d<1.4&&Math.abs(pl.y-b.y)<1.6){if(pl.vy<0&&pl.y>b.y+0.4){b.hp=0;pl.vy=11;beep(120,0.25,'sawtooth',0.08,-80)}else hurt(-dx,-dz)}}
 for(const w of wasps){if(w.hit>0)w.hit-=dt;
  if(w.dead){w.dead-=dt;if(w.dead<=0){const[x,z]=place(15,28);Object.assign(w,{x,z,dead:0,hp:1})}continue}
  if(w.hp<=0){w.dead=10;G.kills++;killFx(w);say('Squirm',pick(Q.kill),2);hud();continue}
  w.ph+=dt;const dx=pl.x-w.x,dz=pl.z-w.z,d=Math.hypot(dx,dz);const tr=d<16?1:0;
  const tx=pl.x+Math.cos(w.ph)*6*tr,tz=pl.z+Math.sin(w.ph)*6*tr;
  if(tr){w.x+=(tx-w.x)*dt*0.8;w.z+=(tz-w.z)*dt*0.8}else{w.x+=Math.cos(w.ph*0.5)*2*dt;w.z+=Math.sin(w.ph*0.5)*2*dt}
  w.y=H(w.x,w.z)+3.5+Math.sin(w.ph*3)*0.4;w.cd-=dt;
  if(tr&&w.cd<=0){w.cd=2.5+Math.random()*1.5;const ty=pl.y+1,l=Math.hypot(dx,ty-w.y,dz);stinks.push({x:w.x,y:w.y,z:w.z,v:[dx/l*12,(ty-w.y)/l*12,dz/l*12],t:3,s:0.5});beep(900,0.08,'sawtooth',0.03)}}
 const B=G.boss;
 if(B){if(B.hit>0)B.hit-=dt;B.y=H(B.x,B.z);const dx=pl.x-B.x,dz=pl.z-B.z,d=Math.hypot(dx,dz);B.yaw=Math.atan2(dx,dz);
  if(B.hp>0){const rage=B.hp<B.max/2;B.cd-=dt;
   if(d>6){B.x+=dx/d*(rage?2.6:1.6)*dt;B.z+=dz/d*(rage?2.6:1.6)*dt}
   if(B.cd<=0){B.cd=rage?1.1:1.8;const n=rage?5:3;
    for(let k=0;k<n;k++){const a=B.yaw+(k-(n-1)/2)*0.25;stinks.push({x:B.x,y:B.y+2.5,z:B.z,v:[Math.sin(a)*13,5,Math.cos(a)*13],t:4,s:1,grav:1})}
    beep(80,0.3,'sawtooth',0.08,40);if(Math.random()<0.35)say('Baron Von Stinkbug',pick(["Those caps are MINE, noodle!","Smell my wrath!","I'll use you as a shoelace!","Mwahaha! Pee-yew!"]),2.5)}
   if(d<3.2&&Math.abs(pl.y-B.y)<3)hurt(-dx,-dz,2);
  }else if(!G.ending){G.ending=true;killFx(B);killFx(B);shake=1;beep(60,1.2,'sawtooth',0.1,-40);
   for(const c of caps)if(!c.got){c.got=true;pl.caps++}hud();setTimeout(()=>{G.ending=false;nextLevel()},2500)}}
 for(const s of stinks){s.t-=dt;if(s.grav||s.fx)s.v[1]-=18*dt;s.x+=s.v[0]*dt;s.y+=s.v[1]*dt;s.z+=s.v[2]*dt;
  if(!s.fx){if(s.y<H(s.x,s.z))s.t=0;if(Math.hypot(s.x-pl.x,s.y-pl.y-0.9,s.z-pl.z)<1.1){s.t=0;hurt(s.v[0],s.v[2])}}}
 stinks=stinks.filter(s=>s.t>0);
 if(LV.done()&&!LV.boss&&!G.ending){G.ending=true;say('Squirm',"That's everything here. Onward!",2);setTimeout(()=>{G.ending=false;nextLevel()},1800)}
 if(talkT>0){talkT-=dt;if(shown<typing.length){shown=Math.min(typing.length,shown+dt*60);
   let s=typing.slice(0,Math.floor(shown));if(s.lastIndexOf('<')>s.lastIndexOf('>'))s=typing.slice(0,typing.indexOf('>',s.length)+1);talk.innerHTML=s}
  if(talkT<=0)talk.style.display='none'}
}
function render(){
 gl.viewport(0,0,320,240);gl.clearColor(...LV.sky.map((k,i)=>k*LV.tint[i]),1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.uniformMatrix4fv(uP,false,persp(1/Math.tan(0.55),4/3,0.1,120));
 const sk=shake>0?(Math.random()-0.5)*shake:0;
 let e=[pl.x-Math.sin(camYaw)*7+sk,pl.y+3.2+sk,pl.z-Math.cos(camYaw)*7];e[1]=Math.max(e[1],H(e[0],e[2])+0.8);
 gl.uniformMatrix4fv(uV,false,lookAt(e,[pl.x,pl.y+1.4,pl.z]));gl.uniform1f(uFl,0);
 draw(ground,0,0,0);draw(water,0,Math.sin(time)*0.05,0);
 for(const d of decor){const y=H(d.x,d.z),o={x:d.x,y,z:d.z,yaw:d.x,s:d.s};
  if(d.k=='tree'){part(M.trunk,o,0,1.5,0);part(M[LV.trees],o,0,4.2,0)}
  else if(d.k=='shroom'){part(M.stalk,o,0,0.6,0);part(M[LV.shroom],o,0,1.3,0);part(M.spot,o,0.5,1.75,0.3);part(M.spot,o,-0.4,1.7,-0.5)}
  else if(d.k=='can'){part(M.can,o,0,0.9,0)}else part(M.rock,o,0,0.1,0)}
 for(const c of caps)if(!c.got)draw(M.cap,c.x,H(c.x,c.z)+0.9+Math.sin(time*3+c.x)*0.15,c.z,time*3);
 for(const p of pickups)if(!p.got&&(p.k=='heart'||G.hasGun))draw(M[p.k],p.x,H(p.x,p.z)+0.7+Math.sin(time*2+p.z)*0.1,p.z,time*2);
 for(const p of peas)draw(M.pea,p.x,p.y,p.z);
 for(const s of stinks)draw(s.fx?M.pea:M.stink,s.x,s.y,s.z,time*5,s.fx?1.3:(s.s||1));
 for(const b of bugs){const o={x:b.x,y:b.y,z:b.z,yaw:b.dir,s:1};
  if(b.dead){if(b.dead>7)part(M.bug,o,0,0.1,0,1,0.25);continue}
  gl.uniform1f(uFl,b.hit>0?0.6:0);const hop=Math.abs(Math.sin(time*10))*0.15;part(M.bug,o,0,0.45+hop,0);part(M.bugHead,o,0,0.55+hop,0.85);
  part(M.ant,o,0.15,1.0+hop,0.95);part(M.ant,o,-0.15,1.0+hop,0.95);part(M.eye,o,0.15,0.7+hop,1.1,0.6);part(M.eye,o,-0.15,0.7+hop,1.1,0.6)}
 for(const w of wasps){if(w.dead)continue;const o={x:w.x,y:w.y,z:w.z,yaw:Math.atan2(pl.x-w.x,pl.z-w.z),s:1};
  gl.uniform1f(uFl,w.hit>0?0.6:0);part(M.wasp,o,0,0,0);part(M.stinger,o,0,-0.1,-0.7);part(M.eye,o,0.15,0.15,0.5,0.6);part(M.eye,o,-0.15,0.15,0.5,0.6);
  const f=Math.sin(time*50)*0.15;part(M.wing,o,0.5,0.3+f,0);part(M.wing,o,-0.5,0.3-f,0)}
 gl.uniform1f(uFl,0);
 if(toad){const o={x:toad.x,y:H(toad.x,toad.z),z:toad.z,yaw:Math.atan2(pl.x-toad.x,pl.z-toad.z),s:1};const br=1+Math.sin(time*2)*0.04;
  part(M.toad,o,0,0.8,0,1,br);for(const sx of[-0.45,0.45]){part(M.toadEye,o,sx,1.55,0.45);part(M.toadLid,o,sx,1.7,0.45);part(M.pupil,o,sx,1.5,0.72,1.2)}}
 const B=G.boss;if(B&&B.hp>0){const o={x:B.x,y:B.y,z:B.z,yaw:B.yaw,s:1};gl.uniform1f(uFl,B.hit>0?0.5:0);const br=1+Math.sin(time*3)*0.05;
  part(M.baron,o,0,1.6,0,1,br);part(M.baronHead,o,0,2.2,2.6);part(M.crown,o,0,3.2,2.6);part(M.monocle,o,0.4,2.4,3.55);
  part(M.eye,o,0.4,2.4,3.5);part(M.eye,o,-0.4,2.4,3.5);part(M.pupil,o,0.4,2.35,3.6,1.3);part(M.pupil,o,-0.4,2.35,3.6,1.3);
  for(let k=0;k<3;k++)for(const sx of[-1,1])part(M.ant,o,sx*2.2,0.4,(k-1)*1.2,2.5);gl.uniform1f(uFl,0)}
 if(!(pl.inv>0&&Math.floor(time*15)%2)){const o={x:pl.x,y:pl.y,z:pl.z,yaw:pl.yaw,s:0.6};const sq=pl.squash;
  const sw=Math.sin(pl.walk),idle=Math.sin(time*2.5);
  for(const sx of[-1,1]){part(M.limb,o,sx*0.25,0.4,sx*sw*0.3);part(M.shoe,o,sx*0.25,0.08,sx*sw*0.3+0.1)}
  for(let i=0;i<5;i++){const sway=Math.sin(time*3+i*0.8)*0.06*i+Math.sin(pl.walk)*0.05*i;part(M.seg,o,sway,(0.85+i*0.48)*sq,0,1-i*0.04,1)}
  const hy=(0.85+5*0.48)*sq+0.15,hx=Math.sin(time*3+4)*0.3;
  part(M.head,o,hx,hy,0.05);part(M.band,o,hx,hy+0.3,0.05,0.95);
  for(const sx of[-1,1]){part(M.eye,o,hx+sx*0.22,hy+0.05,0.52);part(M.pupil,o,hx+sx*0.22,hy+0.02,0.62);part(M.lid,o,hx+sx*0.22,hy+0.18,0.55)}
  const ay=2.0*sq+idle*0.05;
  if(G.hasGun){part(M.limb,o,0.5,ay,0.3);part(M.limb,o,-0.3,ay,0.4);part(M.gun,o,0.2,ay,0.9);part(M.gunTip,o,0.2,ay,1.4);
   if(pl.flash>0){gl.uniform1f(uFl,0.5);part(M.flash,o,0.2,ay,1.7,1.5);gl.uniform1f(uFl,0)}}
  else for(const sx of[-1,1]){part(M.limb,o,sx*0.62,ay,-sx*sw*0.3);part(M.glove,o,sx*0.62,ay-0.35,-sx*sw*0.3)}}
}
setInterval(()=>{if(started)hud()},500);
requestAnimationFrame(frame);
