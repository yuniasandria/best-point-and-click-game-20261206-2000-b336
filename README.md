[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/yuniasandria/best-point-and-click-game-20261206-2000-b336/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/yuniasandria/best-point-and-click-game-20261206-2000-b336/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# The Midnight Noodle Cart

A point and click adventure for the [make.fun](https://make.fun) bounty
**Make the best point and click game** (`best-point-and-click-game-20261206-2000`).

You are Pip, a young cook's apprentice. On the last night before the dawn
train leaves, Inspector Bram arrives with his clipboard of doom: one bowl
will decide whether Mina's noodle cart is stamped APPROVED or shut down.
Light the paper lantern, find the chili oil where the light doesn't reach,
spice the broth, and serve the fire broth while it is still steaming.

## How to play

Open `game/index.html` in a desktop browser — no server, no network, no
install. Click the glowing hotspots to explore and use things:

- **Mouse:** click a hotspot to use it; click a pocket object to hold it.
- **Tab** cycles the hotspots, **Enter** uses the highlighted one.
- **1–3** hold a pocket object, **Esc** closes a message.

Two hand-painted scenes (the night-market stall and the pantry behind the
cart), three characters — Mina the vendor, Inspector Bram, and Miso the cat,
whose hints are translated for you — and a five-step story puzzle chain:
lantern → chili oil → fire broth → full bowl → APPROVED. Every sound is
synthesized live with WebAudio; the game makes zero network requests.

## Files

- `game/index.html` + `game/style.css` — the playable page.
- `game/main.js` — bootstrap, render loop, `?shot=1..4` screenshot presets,
  `?selftest=1` in-page 13-check playthrough.
- `game/state.js` — the state machine (scenes, pockets, five-step chain).
- `game/story.js` — dialogue, hotspot definitions, hints.
- `game/art.js` — all canvas painting: both scenes, Mina, Bram, Miso, the
  cart, the pot, the lanterns, inventory icons.
- `game/puzzles.js` — the puzzle logic, including wrong-order and
  wrong-item replies. A held item never blocks the pantry door.
- `game/input.js` — mouse + keyboard.
- `game/audio.js` — synthesized sounds (click, pour, sizzle, bell, win).
- `main.ts` — Node 22, standard library only: copies `game/` and
  `screenshots/` to the output directory and writes `dossier.json`.
- `screenshots/` — four real renders of the game's own code (1280×800).

## Run it

```sh
# Play locally
node serve.ts   # then open http://localhost:8080

# Build the hand-in output
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE). All art, story, names and sounds are original
to this game.
