# Warung Senja — The Last Cup

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/tucadova-sudo/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/tucadova-sudo/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A point-and-click adventure in a small Indonesian coffee warung at dusk.
Grandmother's warung has been dark for a month — tonight, Raka lights it
again. Find what the warung needs: the old radio, Mochi the cat, the locked
drawer, and the hanging lamp.

## How to play

- **Click** a hotspot to use it (hover to see what can be used). **Tab**
  cycles hotspots, **Enter** uses the focused one.
- **1 / 2** select an inventory item; click a hotspot with an item selected
  to use it there. **Esc** pauses, **R** restarts after the ending.
- The chain: wake the radio for a hint, move the cat to find the brass key,
  unlock the drawer for the matches, and light the lamp to win.

## Play it

Serve `game/` with any static server and open `index.html` in desktop
Chrome — no build step, no network requests, all art drawn in code with
synthesised WebAudio sounds.

## Entry

Built for the [make.fun competition](https://make.fun/c/best-point-and-click-game-20261206-2000)
"Make the best point and click game". `main.ts` (Node 22) copies `game/` and
`screenshots/` to `/output` and writes `dossier.json` with the vendored
make.fun library.
