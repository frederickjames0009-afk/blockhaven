// terrain.js - heightfield, spawn placement, level build
// Classic script: top-level const/let/function share one global scope,
// so load order matters. See games/squirm-modular.html.
let ground,water,decor,caps,bugs,wasps,pickups,peas,stinks,toad,WATER=-1.3,LV;
function H(x,z){const r=Math.hypot(x,z);
 return 1.6*Math.sin(x*0.16+G.lv)*Math.cos(z*0.13)+1.2*Math.sin(x*0.05+z*0.08+G.lv*2)+0.6*Math.cos(z*0.3+x*0.1)-Math.max(0,r-30)*0.45}
function place(minR,maxR){for(let k=0;k<200;k++){const a=rnd()*Math.PI*2,r=minR+rnd()*(maxR-minR),x=Math.cos(a)*r,z=Math.sin(a)*r;if(H(x,z)>WATER+0.7)return[x,z]}return[0,0]}
function buildLevel(i){G.lv=i;LV=LEVELS[i];seed=11+i*97;
 const t=[],S=2.5,R=48;
 for(let x=-R;x<R;x+=S)for(let z=-R;z<R;z+=S){const p=(a,b)=>[a,H(a,b),b];const hh=H(x+S/2,z+S/2);
  let col=hh<WATER+0.5?[0.85,0.75,0.45]:LV.grass[((x+z)/S)&1];t.push([p(x,z),p(x+S,z),p(x+S,z+S),jit(col,0.08)],[p(x,z),p(x+S,z+S),p(x,z+S),jit(col,0.08)]);}
 ground=mesh(t,[0,-1000,0]);
 water=mesh([[[-200,WATER,-200],[200,WATER,-200],[200,WATER,200],LV.water],[[-200,WATER,-200],[200,WATER,200],[-200,WATER,200],LV.water]],[0,-1000,0]);
 decor=[];
 for(let k=0;k<22;k++){const[x,z]=place(8,29);decor.push({k:'tree',x,z,s:0.8+rnd()*0.6})}
 for(let k=0;k<10;k++){const[x,z]=place(5,28);decor.push({k:'shroom',x,z,s:0.6+rnd()*0.8})}
 for(let k=0;k<10;k++){const[x,z]=place(5,30);decor.push({k:rnd()<0.3?'can':'rock',x,z,s:0.5+rnd()*0.9})}
 caps=[];for(let k=0;k<LV.caps;k++){const[x,z]=place(6,29);caps.push({x,z,got:false})}
 bugs=[];for(let k=0;k<LV.bugs;k++){const[x,z]=place(10,28);bugs.push({x,z,y:0,dead:0,dir:rnd()*6,t:0,hp:2,hit:0})}
 wasps=[];for(let k=0;k<LV.wasps;k++){const[x,z]=place(10,28);wasps.push({x,z,y:4,dead:0,ph:rnd()*6,hp:1,cd:2+rnd()*2,hit:0})}
 pickups=[];for(let k=0;k<6;k++){const[x,z]=place(6,28);pickups.push({x,z,k:k%2?'heart':'ammo',got:false})}
 peas=[];stinks=[];
 toad=LV.toad?{x:5,z:2}:null;
 G.boss=LV.boss?{x:0,z:-18,y:0,hp:40,max:40,cd:2,hit:0,yaw:0}:null;
 G.levCaps=0;G.kills=0;
 pl.x=-2;pl.z=6;pl.y=4;pl.vy=0;pl.hp=pl.max;
 gl.uniform3fv(uF,LV.sky);gl.uniform3fv(uT,LV.tint);
 document.getElementById('boss').style.display=LV.boss?'block':'none';
}
