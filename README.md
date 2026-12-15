# twin-atlas-spot-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Muamugns/twin-atlas-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Muamugns/twin-atlas-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**The Twin Atlas** — a spot-the-difference game of six hand-painted plates.
Each scene is drawn twice on canvas from the same seed; its twin quietly
hides 5–8 changes (a lantern gone dark, a cat's tail dropped, a telescope
swung upward, a continent turned pink). Click either picture to mark a
difference in gold before the clock runs out.

- Six plates of rising difficulty: Harbor Dawn, Night Market, Alpine
  Observatory, Botanical Glasshouse, Clockwork Library, Desert Caravan.
- Streak scoring, wrong-mark time penalties, three glowing hints per plate,
  a magnifier lens, a keyboard reticle, pause, and synthesised chimes.
- Pure static files, no network, no assets: every scene is original vector
  art drawn in code (`game/src/scenes-a.js`, `game/src/scenes-b.js`).

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Hand in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`, which
copies `game/` and `screenshots/` to `out/` and writes `out/dossier.json`.

Controls: click either picture to mark · arrows move the reticle · Enter
marks · Tab switches picture · H hint · Z magnifier · P pause · M sound ·
R restart plate.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
