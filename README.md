# clockmakers-twins

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/kiy6dmu/clockmakers-twins/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/kiy6dmu/clockmakers-twins/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**The Clockmaker's Twins** — a spot-the-difference hunt in five hand-painted
canvas scenes: a clockmaker's workshop, a night market, a lighthouse cove, a
botanical glasshouse and a snowy station. Each pair of near-identical pictures
hides 8 differences. Circle them on either picture before the clock runs out;
the magnifying lens zooms where you point, hints cost points, wrong clicks cost
8 seconds, and finding streaks pay extra. Played with mouse or keyboard
(arrows + Enter, H for a hint, P to pause, M to mute), with synthesized chimes
and no network requests — every scene is drawn by the game's own code.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` in a desktop browser. `node main.ts` hands the game
in: it copies `game/` and `screenshots/` to `/output` (or
`MAKEFUN_OUTPUT_DIR`) and writes the dossier with `vendor/makefun-game.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
