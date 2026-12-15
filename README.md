# Twilight Market — Spot the Difference

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yorhedxx/twilight-market-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yorhedxx/twilight-market-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game for the
[make.fun Best Spot the Difference Game bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
Eight hand-designed scenes drawn entirely with code — an Indonesian
twilight market, a harbor morning, a warung kitchen, a rice-field
station, a beach festival, a bakery street, a mountain village and a
garden party at dusk — hiding seventy-seven differences between them.

## Play

Open `game/index.html` in a desktop browser, or serve it locally:

```sh
node serve.ts   # then open http://localhost:8080
```

No build step, no network requests, no libraries: plain static files.

## How it plays

- Two near-identical pictures side by side; click a difference on
  either one and a numbered gold ring marks it on both, with particles,
  a rising chime and a label naming what changed.
- A big counter always shows how many differences remain.
- Three modes: Relaxed (no timer), Classic and Expert (shorter clock,
  smaller click radius). Wrong clicks cost five seconds and break your
  combo; three misses in a row light a free hint.
- Hints work in two stages: first a glowing zone, then an exact ring.
- Synchronised zoom magnifies both pictures together; full keyboard
  play with a crosshair (arrows/WASD, Tab switches picture, Enter
  marks, H hint, Z zoom, P pause, M mute, R restart).
- Stars per scene, progress saved locally, procedural WebAudio sound.

## Layout

- `game/index.html` — shell and canvas.
- `game/src/main.js` — boot, input, animation loop, screenshot staging.
- `game/src/engine.js` — rules: finds, misses, hints, timer, scoring.
- `game/src/hud.js` — header counter, panels, markers, menus, overlays.
- `game/src/paint.js` — shared brushes (people, animals, lanterns…).
- `game/src/scenes-*.js` — the eight scenes and their differences.
- `game/src/audio.js` — procedural sound effects.
- `main.ts` — hand-in: copies `game/` and `screenshots/` to the output
  and writes `dossier.json` via `vendor/makefun-game.ts` (official kit,
  unmodified).
- `screenshots/` — four real renders of the game, cover first.

## License

MIT — see `LICENSE`.
