# Assets — This House Has Rules

All artwork in this folder is original to this project, created during the build (October 31 – November 1, 2026) in a painterly storybook style. No image has text baked into it — every word the game shows is rendered by the engine, so the plates stay language-neutral. Each plate exists twice: a full-size **PNG master** and a **WebP** version at web weight, with the same filename stem.

| Plate | Files | What it is |
|---|---|---|
| Key art | `key-art.png` / `key-art.webp` | The game's cover image: the house at night, the ghost at the door. Used as the submission cover. |
| Ending — Trick | `ending-trick.png` / `ending-trick.webp` | Ending plate for the Trick ending. `content.js` names the WebP as that ending's art. |
| Ending — Treat | `ending-treat.png` / `ending-treat.webp` | Ending plate for the Treat ending. `content.js` names the WebP as that ending's art. |
| Ending — Ship | `ending-ship.png` / `ending-ship.webp` | Ending plate for the Ship (Ghost Ship) ending. `content.js` names the WebP as that ending's art. |
| House exterior | `house-exterior-bg.png` / `.webp` | Background plate: the house from the street, dusk. |
| Living room | `interior-living-room-bg.png` / `.webp` | Background plate: the release-night interior. |
| Night map | `night-map-bg.png` / `.webp` | Background plate: the house and grounds from above, at night. |
| Ghost character | `ghost-character.png` / `.webp` | Character sheet for the ghost (the player). |
| Ghost expressions | `ghost-expressions.png` / `.webp` | Expression sheet: the ghost's faces, one per mood the engine draws. |
| Props | `props-sheet.png` / `.webp` | Prop sheet: pumpkins, the rubber duck, and the house's furniture. |

A note on usage: the playable page draws its scenes procedurally on a single canvas, in the plates' style; the only plates the game data names are the three ending WebPs above. The background and character plates are the design-phase artwork the game's look was built from, kept in the repo as part of the build record.

Licensed under MIT with the rest of the repository — see `../LICENSE`.
