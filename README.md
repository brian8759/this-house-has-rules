# This House Has Rules

*The rules are already written. Find what they forgot.*

**▶ Play it in your browser: https://brian8759.github.io/this-house-has-rules/**

It's Halloween night, and it's also release night. You are the ghost.

You've slipped into the house where tonight's release is being prepared, riding the developer's rubber duck, and you intend to get the evening done *your* way — tidier, faster, with more flair. One problem: an engineer wrote this house's rules before you arrived. They are posted at every door. And they don't need the engineer awake to work.

*This House Has Rules* is a three-minute, choice-driven web game about being corrected by a steering file — built for Kiroween 2026 (Costume Contest).

## How to play

- **Three doors**: The Cleanup Door, The Renaming Door, and The Gift Door. At each door you're given a job, the rules posted on that door, and four tricks to choose from: do the task straight, lean on the exact wording of a rule ("it said *ask*… it never said *wait*"), or slip around the furniture.
- **Rules fire automatically.** If a rule in the house file covers your trick, it fires — nobody decides anything — and its full verbatim text is spotlit center-stage so you can read precisely which sentence stopped you. If the file forgot to cover you, you get away with it.
- **The house learns.** Between doors, an analysis names the trick you just used and pins a fresh patch written against it. The patch joins the house file, so every later door is stricter because of what *you* did.
- **Two meters, shown as weather, not numbers.** CHAOS is the storm cloud over your head; SHIP is the dawn outside the window. After the third door the night is tallied — Night Score = SHIP − CHAOS — your route is pinned up as a row of glyphs, and one of three endings plays, each with its own ending plate:
  - **Treat** — you behaved; the house lets you keep one small thing.
  - **Trick** — you blew the fuse; the human pulls the plug.
  - **Ship (Ghost Ship)** — the release goes out — your way.

**Controls:** keyboard `1`–`4` picks a trick, `Enter` advances. With a mouse, hover previews the rule a trick answers to and a click commits it; on touch, the first tap previews and the second commits. Every beat is also narrated into a screen-reader live region.

## The joke is that it isn't really a joke

Every rule card in the game is a real steering rule, quoted verbatim. The trigger types are Kiro's real steering inclusion modes (`always`, `fileMatch`). The between-door patches are what Kiro's Analyze Requirements does to a spec. And the game was built the same way it plays: inside Kiro, from the real `/.kiro` in this repo — steering files that steered the build, a spec that drove the code, and a build record you can inspect. See `/.kiro` and the Devpost write-up for the full story.

One honest note: the in-game house is a deterministic, dramatized simulation. Real steering is persistent guidance for a model, not a guarantee of literal execution — the game sharpens literal compliance into a spotlight so the lesson is playable. What is *not* sharpened is the build record: steering, spec, and verification, all in the repo.

## Run it locally

Zero dependencies, zero backend, no build step. Either:

- open `index.html` in any modern browser, or
- serve the folder statically, e.g. `python3 -m http.server 8000`, and visit `http://localhost:8000`.

It plays anywhere, even offline. The whole game renders on a single 480×270 canvas; all story copy lives in `content.js` as data — the engine (`game.js`) contains no hardcoded story text. The only image files the game data names are the three ending plates in `assets/`.

## Repository structure

| Path | What it is |
|---|---|
| `index.html` | The page. Loads `content.js`, then `game.js`. |
| `game.js` | Engine: state machine, deterministic rule resolver, canvas renderer. |
| `content.js` | All content as data: rules (verbatim), levels, tricks, patches, endings. |
| `style.css` | Page styling (the game itself is canvas-rendered). |
| `assets/` | Original artwork: key art, background and character plates, ending plates. See `assets/ASSETS_README.md`. |
| `.kiro/steering/` | The five steering files that steered the build (`game-rules.md`, `product.md`, `structure.md`, `tech.md`, `visual-style.md`). |
| `.kiro/specs/this-house-has-rules/` | The spec that drove development: `requirements.md` (EARS), `design.md`, `tasks.md`. |
| `screenshots_2026-11-25/` | Captured screens from the final build (doors, patch, combo, endings). |
| `LICENSE` | MIT. |

## Built with Kiro

This game is a Kiroween 2026 entry in the **Costume Contest** category: a real developer-tool behavior — steering files that correct an agent automatically — wearing a haunted house, with the player inside the costume as the ghost. It was designed, specced, and built inside Kiro; the `/.kiro` folder at the root of this repo is the evidence, and it is not gitignored.

## License

MIT — see `LICENSE`. Copyright (c) 2026 Baiqian Zhang.
