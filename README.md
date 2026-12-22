# Blockhaven

Original browser games by way of an N64-era afternoon. Everything here is one self-contained HTML file: open it in Chrome, Firefox or Edge and play. No build step, no dependencies, no install.

## Games

### blockhaven.html - a voxel sandbox

A 48x28x48 block world generated fresh on every load. Rolling hills, sand in the low ground, trees and caves.

- **WASD** move, **Space** jump, mouse to look around
- **Left click** digs a block, **right click** places one
- **1-6** pick a block: Moss, Soil, Slate, Dune, Amethyst, Ember
- Blocks are drawn with a grainy pixel pattern and dark outlines
- Gravity and collision are in; fall off the edge and you drop back in from the sky

### squirm.html - Squirm's Rough Morning

A third-person N64-style platformer with a cheeky cartoon hero.

- **Story:** Squirm the worm wakes up under a mushroom after a party at Grumbo the Toad's lily pad. His 12 lucky bottle caps are gone - Baron Von Stinkbug's goons took them to build a throne. Three chapters, from a sunny meadow to Stingtown at sunset to the Stink Palace.
- **The N64 look:** rendered at 320x240 and scaled up with chunky pixels, flat-shaded low-poly models, limited colour, distance fog, plus a chiptune loop and sound effects.
- **Combat:** the Pea Popper. Click to fire (it auto-aims within a cone of the camera), **R** to reload. Beetles take two hits and chase you, wasps circle and lob stink balls, and the Baron fires spreads of stink bombs and taunts you. At half health he speeds up.
- **Also:** 5 hearts, health and ammo pickups, stomping beetles from above, screen shake, damage flashes, story scenes between chapters, and a win screen.
- **Controls:** **WASD** move, mouse or arrow keys turn the camera, **Space** jump, **click** shoot, **R** reload, **E** talk.

## Status

Both games were checked for syntax errors and never playtested - the sandbox they were written in cannot open a browser. Expect rough edges and report anything broken.

## Roadmap

- [ ] Split squirm.html into modules: player, enemies, levels, audio, render
- [ ] Save games (localStorage)
- [ ] A second playable character
- [ ] Level editor
- [ ] Boss rush mode
- [ ] Squirm chapter 4

## Licence

Original work. Everything here - names, characters, world, music, art - is new. Not affiliated with, and containing no assets from, any existing game.
