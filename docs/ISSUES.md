# Issue backlog

Paste these into GitHub Issues, or ask me to open them as real issues.

## split the monolith

`games/squirm.html` is about 27 KB in one script tag. Split into `src/render.js`, `src/terrain.js`, `src/player.js`, `src/enemies.js`, `src/levels.js`, `src/audio.js`, `src/ui.js` and load them with plain `<script>` tags so it still runs from the filesystem with no build step.

## save games

Store chapter, caps collected, ammo and hearts in localStorage so a refresh does not wipe progress. Add a "continue" option on the title screen.

## gamepad and touch controls

Gamepad API for sticks and buttons, plus on-screen sticks for phones. Target: playable on a tablet.

## authored levels

Enemy spawns, cap positions and pickups are currently random. Move to data-driven level files with fixed,
hand-tuned placements, with the random generator kept as a fallback.

## second character

A playable character with a different weapon and movement - a flying wasp with a shorter clip, a slug that cannot jump but takes more hits.

## boss rush

A mode that drops the player straight against the Baron and a beefed-up version, no collection goals.

## difficulty settings

Easy / normal / hard: enemy speed, health, enemy count, ammo drops.

## mobile performance pass

Render at 240x180 on small screens, drop segment count on spheres, cap projectile lifetimes.

## chapter 4

The warehouse where the caps were minted, plus a second boss.
