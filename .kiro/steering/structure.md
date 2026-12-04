<!-- This House Has Rules — KIRO_PACK v4 · 2026-10-31 -->
# Structure Steering — This House Has Rules

> 注记（原名）：本项目在 v3.1 及之前称 Ghost in the Spec；自 v4 起更名为 **This House Has Rules**。旧名仅在此处注记一次——正文、代码、仓库与一切对外材料一律用新名。

## Repo layout (target)
```
this-house-has-rules/
├── index.html          # the page; links style.css, content.js, game.js
├── style.css           # all styling (tokens on :root; state via classes)
├── content.js          # ALL game content as data (levels, tricks, triggers, patches, endings, badges)
├── game.js             # engine: state, trigger resolver, audit shrink, endings (no story text)
├── assets/             # painterly artwork set (png masters + webp runtime twins) + ASSETS_README.md
├── scripts/
│   └── validate-content.mjs   # rule-source discipline checker (run by the hook below and in Phase 5)
├── README.md
├── LICENSE             # MIT
├── GAME_DESIGN.md      # design canon, v4 (from starter kit)
├── LEVELS.md           # full level content, v4 (from starter kit)
├── RULE_TABLE.md       # the single source of truth for every rule card (from starter kit)
├── V4_CONCEPT_BRIEF.md # the v4 role-flip decision record (from starter kit)
├── .kiro/
│   ├── steering/       # product.md, tech.md, structure.md, game-rules.md
│   ├── specs/this-house-has-rules/   # requirements.md, design.md, tasks.md
│   └── hooks/          # content-guard.json — PostFileSave on content.js runs scripts/validate-content.mjs
└── (no other top-level folders in v1)
```

## Rules
- `/.kiro` is committed and is NEVER added to `.gitignore`. If a `.gitignore` exists, it must not match `.kiro` in any pattern. `/.kiro` is present from commit #1 — the build evidence is part of the submission.
- The design docs (`GAME_DESIGN.md`, `LEVELS.md`, `RULE_TABLE.md`, `V4_CONCEPT_BRIEF.md`) live in the repo as the canon the build was driven from. Content in `content.js` is ported from them **verbatim**; if ported text and a doc disagree, the doc wins and the port is fixed.
- Content edits go in `content.js` only; engine edits in `game.js` only. A change that needs both is a design change — update `.kiro/specs/this-house-has-rules/design.md` in the same PR.
- Every PR description states which spec task(s) from `tasks.md` it completes.
- Artwork lives in `assets/` only, referenced by the filenames in `ASSETS_README.md`. No image is generated or edited at build time with text inside it (see tech.md).
- Keep the file count flat and small: this is a three-minute game, not a platform. New files require a sentence of justification in the PR.
