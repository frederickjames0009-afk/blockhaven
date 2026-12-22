# Squirm's Rough Morning - design doc

## Logline

A hungover worm with arms, legs and a bad attitude has to win back twelve lucky bottle caps from a monocled bug baron, one stomped beetle at a time.

## Tone

The pitch is 1998 Saturday-morning cartoon: cheeky, sarcastic, slightly gross, never mean. Squirm complains constantly. Villains are petty and rude rather than scary. Humour stays clean - innuendo is implied at most, never explicit.

## Characters

**Squirm** - the hero. Pink segmented worm, five body segments, white gloves, brown shoes, pale headband, permanently half-closed eyelids. Owns nothing but the caps. Wants to go back to bed.

**Grumbo the Toad** - the informant. Sulks on a lily pad, insults everyone, hands over the Pea Popper only because he is annoyed. Chapter 1 only.

**Baron Von Stinkbug** - the villain. Ten-foot green bug, gold crown, monocle, six legs. Built a throne out of stolen caps. Fights by lobbing stink bombs and yelling about how rich he is.

**Beetles** - the basic enemy. Purple, two hits, chase the player across open ground, drop caps.

**Wasps** - the ranged enemy. Circle overhead, lob stink balls, one hit.

## Structure

Three chapters, each: story scene, open level, collect goal, exit scene.

| Chapter | Level | Palette | Goal | New thing |
| --- | --- | --- | --- | --- |
| 1 | The Morning After | Sunny green meadow | 5 caps + talk to Grumbo | Guns, beetles, caps |
| 2 | Stingtown at Sunset | Orange sky, dead trees | 4 caps + 8 kills | Wasps, ranged combat |
| 3 | The Stink Palace | Dark toxic swamp, glowing mushrooms | Defeat the Baron | Boss fight, stink bombs |

## Systems

- **Render:** 320x240 canvas upscaled with nearest-neighbour pixels for the N64 look. Flat shading, per-triangle colour, distance fog to the sky colour, per-level colour tint.
- **Physics:** slope heightfield, gravity, simple jump arcs, stomp detection by downward velocity plus vertical gap.
- **Combat:** hitscan auto-aim within a cone of the camera direction, projectile visuals, reload timer, reserve ammo.
- **Enemies:** chase / orbit states, attack cooldowns, hit flash, death burst, respawn after a delay.
- **Audio:** WebAudio square and triangle oscillators. One chiptune loop per chapter, plus firing, hit, death, pickup, hurt and reload effects.
- **UI:** caps counter, hearts, ammo, per-chapter objective, boss health bar, typewriter dialogue box, story scenes.

## Roadmap

1. Split the single file into modules: `render`, `terrain`, `player`, `enemies`, `levels`, `audio`, `ui`.
2. Save games in localStorage: chapter, caps, ammo.
3. A second playable character with a different weapon.
4. A level editor that exports level data.
5. Boss rush and time-trial modes.
6. Chapter 4: the warehouse where the caps were made.

## Known gaps

- Untested in a real browser. Every build so far passed a syntax check only.
- No mobile or gamepad controls.
- No difficulty settings.
- Enemy count and pickup placement are random per level load, not authored.
