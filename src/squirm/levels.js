// levels.js - level and story data
// Classic script: top-level const/let/function share one global scope,
// so load order matters. See games/squirm-modular.html.
const LEVELS=[
 {name:"Chapter 1: The Morning After",sky:[0.55,0.72,1],tint:[1,1,1],water:[0.2,0.4,0.9],grass:[[0.3,0.68,0.25],[0.36,0.74,0.3]],
  trees:'leaves',shroom:'shroomCap',bugs:6,wasps:0,caps:5,boss:false,toad:true,
  goal:()=>`Find 5 caps (${G.levCaps}/5)`+(G.hasGun?'':' · Talk to Grumbo (E)'),done:()=>G.levCaps>=5&&G.hasGun},
 {name:"Chapter 2: Stingtown at Sunset",sky:[1,0.55,0.35],tint:[1.1,0.85,0.75],water:[0.5,0.3,0.5],grass:[[0.55,0.5,0.25],[0.6,0.55,0.3]],
  trees:'deadLeaves',shroom:'shroomCap',bugs:5,wasps:6,caps:4,boss:false,toad:false,
  goal:()=>`Find 4 caps (${G.levCaps}/4) · Bugs squashed: ${G.kills}/8`,done:()=>G.levCaps>=4&&G.kills>=8},
 {name:"Chapter 3: The Stink Palace",sky:[0.15,0.1,0.25],tint:[0.75,0.8,1.15],water:[0.3,0.6,0.1],grass:[[0.25,0.3,0.2],[0.3,0.35,0.22]],
  trees:'deadLeaves',shroom:'glowCap',bugs:2,wasps:3,caps:3,boss:true,toad:false,
  goal:()=>`Defeat Baron Von Stinkbug!`,done:()=>G.boss&&G.boss.hp<=0},
];
const STORY=[
 [["Last Night...","Squirm the worm had exactly one thing to his name: twelve lucky bottle caps. Then he went to Grumbo's lily-pad party."],
  ["This Morning","He woke up under a mushroom. Headband on. Dignity off. Caps: zero."],
  ["Squirm","\"Okay. Okay. Retrace your steps, Squirm. Step one... find the toad who poured the drinks.\""]],
 [["Grumbo's Confession","\"Fine. FINE. Baron Von Stinkbug's goons swiped your caps while you were dancing on my table. He's building a throne out of 'em.\""],
  ["Squirm","\"A throne. Out of MY caps. Right. Gimme that pea popper.\""],
  ["Chapter 2","The trail leads east, to Stingtown — where the wasps run the place and the sun never quite sets."]],
 [["A Wasp, Before Passing","\"Bzzz... the Baron's palace... past the swamp... he's got your last three caps... and a monocle...\""],
  ["Squirm","\"A monocle. This guy is SO going down.\""],
  ["Chapter 3","Night falls. The air smells like old socks. Somewhere ahead, a bug in a crown is sitting on stolen treasure."]],
 [["Victory!","Baron Von Stinkbug pops like a bad cheese and rains bottle caps across the swamp."],
  ["Squirm","\"Twelve. All twelve. And not a single lesson learned.\""],
  ["THE END","Squirm went home, crawled under his mushroom, and slept for three days. Thanks for playing!"]],
];
