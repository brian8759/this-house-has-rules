# This House Has Rules — product steering

Kiroween 2026 entry (Costume Contest). A Halloween game about rules that correct you.

## Core concept (v4, decided 2026-10-31)

- The player IS the troublemaker: a little sheet ghost going trick-or-treating, hunting for loopholes in the house's written rules.
- The house's rules are pre-written steering rules. They auto-fire and correct the player's tricks — no human intervenes in the moment. This is the game's embodiment of Kiro steering: rules written in advance, enforced automatically.
- Between levels, the human patches the rules (an Analyze-Requirements-style amendment beat: the system names what the trick exploited, the human approves the patch).
- The finale is an audit in the spirit of property-based testing: it takes the player's best trick of the night and shrinks it to a minimal counterexample, then the ghost completes the final rule ("SAY IT BACK").
- Three endings. The Treat ending contains a human-written exemption: the ghost may keep one harmless thing.

## Title and voice

- Title: This House Has Rules
- Tagline (draft): "The rules are already written. Find what they forgot."
- Tone: cute-spooky, never horror. The ghost is cheeky, the house is strict but fair.

## Art

- Use the images in `assets/` (see `assets/ASSETS_README.md` for the style guide and file map).
- Never render text inside images. All titles, rule cards and UI text are typeset in code.
- New art must match the pack: painterly storybook style, deep teal night palette, warm amber accents, glowing teal eyes on the ghost.

## Hard rules for building

- Rule-card wording has a single source of truth (RULE_TABLE, supplied by Brian/Zaza). Never invent rule-card text; ask for the current file first.
- `/.kiro` lives at the repo root and is never gitignored.
- Build only inside this project folder.
