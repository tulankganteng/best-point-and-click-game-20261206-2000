# The Last Light of Tanjung Senja

An original point-and-click adventure for the make.fun bounty
**best-point-and-click-game-20261206-2000** ("Make the best point and click game").

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/tulankganteng/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/tulankganteng/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

## The game

Dusk is falling on Tanjung Senja, and the lighthouse beacon has gone dark.
You are the keeper's young helper, and the ships out at sea are sailing
blind. Talk to Pak Darma, find the brass key, open the old sea chest, and
relight the lamp before the night swallows the coast.

- **Pak Darma** — the old keeper, who remembers everything you have done
  and always knows the next step.
- **The puzzle** — key, chest, oil, match, light: five small steps told by
  the story, completable in about two minutes of clicking.
- **The scene** — a painted dusk coast, drawn entirely in code: a striped
  lighthouse, a thatched cottage, a setting sun over the sea, and a fishing
  boat heading for the light.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any
static server). No build step, no network requests, no downloads.

- **Click** a glowing hotspot to talk, take, open, or use.
- **Click an object** in the pocket strip to hold it, then click a hotspot
  to use it on that hotspot.
- **Esc** closes dialogue. **Tab** cycles hotspots, **Enter** uses the
  focused one. The speaker button (top right) mutes the sounds.
- Sounds are tiny WebAudio bleeps generated in code — no audio files.

## Files

- `game/index.html` — the page; `game/src/` holds one file per job:
  `main.js` (boot and loop), `scene.js` (the painted coast),
  `keeper.js` (Pak Darma and his remembering dialogue), `hotspots.js`
  (clickable spots and hover labels), `dialogue.js` (the dialogue box),
  `inventory.js` (the pocket strip), `puzzle.js` (the key–chest–oil–match
  chain), `audio.js` (WebAudio bleeps), `overlays.js` (title and win
  screens), `state.js` (what the player has done).
- `screenshots/` — three real renders of the game in a browser: the opening
  scene, a mid-play dialogue, and the lit beacon.
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json` with the vendored
  `vendor/makefun-game.ts`.
