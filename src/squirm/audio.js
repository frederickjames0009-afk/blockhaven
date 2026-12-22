// audio.js - WebAudio effects, tunes, dialogue, story scenes
// Classic script: top-level const/let/function share one global scope,
// so load order matters. See games/squirm-modular.html.
let AC=null;
function beep(f,d=0.1,type='square',v=0.06,slide=0){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;
 if(slide)o.frequency.linearRampToValueAtTime(Math.max(20,f+slide),AC.currentTime+d);
 g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(0.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}
const TUNES=[[110,0,165,0,147,0,131,123,110,0,165,0,196,185,165,0],[98,0,147,131,0,117,0,98,110,0,165,147,0,131,117,0],[73,73,0,87,0,73,110,0,104,0,87,0,73,0,65,0]];let step=0;
function music(){if(!started)return;const tn=TUNES[Math.min(G.lv,2)],n=tn[step++%tn.length];if(n){beep(n,0.22,'triangle',0.08);if(step%4==1)beep(n*2,0.08,'square',0.02)}}

const talk=document.getElementById('talk');let talkT=0,typing='',shown=0;
function say(who,txt,t=4){typing=`<b>${who}:</b> `+txt;shown=0;talkT=t;talk.style.display='block'}
const pick=a=>a[Math.floor(Math.random()*a.length)];
const Q={cap:["Come to papa.","That's rent money, baby!","Shiny. Like my future. Which is not shiny.","Who throws bottle caps in a BUSH?"],
 hurt:["OW! Watch the face!","Hey! Personal space, ya crunchy jerk!","Do worms bruise? Asking for me."],
 kill:["Pop goes the bug!","Nothin' personal, pal.","Bug splat. Ten outta ten.","Who's crunchy now?"],
 empty:["Click click. Uh oh."],reload:["Reloadin'! Cover me! ...Nobody's gonna cover me."]};
const toadLines=["Oh great. A worm. With LEGS. Evolution phoned it in.",
 "Yeah, I know where your caps went. But you look like you couldn't fight a raisin. Here — take my Pea Popper. CLICK to shoot, R to reload.",
 "Find the caps the beetles dropped around here, then head east. And don't come back."];let toadI=0;

const sceneEl=document.getElementById('scene');let sceneQ=null,sceneI=0,sceneDone=null;
function scene(list,cb){sceneQ=list;sceneI=0;sceneDone=cb;sceneEl.style.display='flex';showScene();document.exitPointerLock()}
function showScene(){sceneEl.querySelector('h2').textContent=sceneQ[sceneI][0];sceneEl.querySelector('p').textContent=sceneQ[sceneI][1];beep(440,0.08)}
function nextScene(){if(!sceneQ)return;sceneI++;if(sceneI>=sceneQ.length){sceneEl.style.display='none';sceneQ=null;sceneDone&&sceneDone();C.requestPointerLock()}else showScene()}
sceneEl.onclick=nextScene;
