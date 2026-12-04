<!-- This House Has Rules — KIRO_PACK v4 · 2026-10-31。视觉层以 assets/ASSETS_README.md 为准（绘本水粉风素材包）；呈现纪律（文字预算、一屏一个决定、无障碍地板）沿用 UI_UX_SPEC v3 中未被素材包取代的部分，冲突时以 ASSETS_README + 本文件为准。 -->
# Tech Steering — This House Has Rules

## Stack
- One static page: `index.html` + `style.css` + `game.js` + `content.js`. Vanilla HTML/CSS/JS only.
- No frameworks, no bundler, no build step, no npm dependencies, no external network requests (no webfonts, no CDNs, no analytics).
- Must run from `file://` and from any static host (GitHub Pages / Netlify / S3) with zero configuration, online or offline.

## Architecture invariants
- **Content is data.** Every level, door, task, trick, outcome, trigger, amendment patch, audit line, and ending lives in `content.js` as a plain data structure. The engine in `game.js` contains zero hardcoded story text.
- **State is one object.** All rendering derives from state; no hidden DOM state. State stores (a) the house file in force — every rule's **verbatim text**, trigger type, and source level, including amendment patches as they are pinned — and (b) the full run history of tricks tried, in order (the finale audit and the results replay both read from these, never from re-typed copies).
- **Correction is a pure, deterministic resolution.** A trick's outcome is decided by a resolver over (the trick, the house file in force, the trigger-priority registry) — same inputs, same outcome, always. No randomness in resolution; the only randomized element in the game is the finale audit's *presentation* of replay variants, which is computed from recorded history by a deterministic shrink (see design.md).
- **Conditional content via state keys, never code in content.** Beat variants declare `when` conditions on recorded state (tricks tried, rules in force, patches pinned). The engine evaluates conditions and picks the first matching variant; the unconditional variant is the default and comes last.
- **Meters are clamped in exactly one place** (a single `applyEffects` function), 0–100. It also records run history and sets the fuse latch at Chaos ≥ 100.
- **Endings resolution is a pure function** of final state, first-match-wins per product.md, unit-testable in isolation.
- **Verification surface:** the engine's discrete state space (per-level trick picks × trigger outcomes × audit results × 3 completions) must be enumerable headlessly, so the build-phase exhaustive check (ending mutual-exclusion/coverage, clamp, latch, badge reachability) and the PBT correctness properties in design.md can run against the real resolution code — not a re-implementation.

## Artwork (v4 visual layer — painterly storybook, local assets only)
- All artwork ships in the repo under `assets/`, from the starter-kit asset package; `assets/ASSETS_README.md` is the visual canon (style, palette, per-file usage). Scenes use the background plates (`house-exterior-bg`, `interior-living-room-bg`, `night-map-bg` for the night map / level path), the ghost from `ghost-character` and `ghost-expressions` (expression states switched by the engine), props from `props-sheet`, endings from `ending-treat` / `ending-trick` / `ending-ship`. Prefer the `.webp` twins at runtime; keep the `.png` masters in the repo.
- **Images never contain text.** Every title, rule card, patch card, and line of copy is typeset in code — rule text verbatim from the canonical rule table (see game-rules.md). Never bake words into an image, never regenerate an existing asset with text in it.
- **Palette law (from ASSETS_README):** deep teal-navy night as the base, warm amber-orange accents (window light, pumpkin glow), moonlight cyan-white for the ghost. Cute-spooky, never horror. Any new or regenerated image must match the palette and the asset package's negative list (no text/watermark, no photorealism, no smooth 3D render look).
- The corkboard is a real stage element (props-sheet / CSS composition): the player's chosen view of the house file — rule cards and, as the night goes on, the amendment patches pinned against your tricks.
- **Motion budget: one living thing per screen — the ghost.** State and causal motion stays (expression switch at 0ms, the firing rule's card slamming to center-stage, cloud sinking); decorative loops are frozen. `prefers-reduced-motion` downgrades state motion to instant switches without losing any information channel.
- **Buttons carry no `→` suffixes**, in-game, ever. All interactive elements are native `<button>`s.

## Typography
- System font stacks only (zero webfonts is a hard constraint): a rounded print stack for the world's text — sentence case always, weights 400/600 only — and a system handwriting stack reserved for handwritten traces (the human's amendment patches, the exemption line).
- JS switches classes and data; it does not write inline styles. Design tokens live as CSS custom properties on `:root`, aligned to the asset palette.

## Accessibility floor (functional layer — none of it is optional)
- One `aria-live="polite"` region speaks every beat as a plain state sentence (level, what the ghost tried, which rule fired or that none did, cloud/sky band, outcomes); visual-only channels (cloud, sky) are `aria-hidden` and always compensated by that region. Nothing is conveyed by color alone.
- Functional text contrast ≥ 4.5:1; functional text ≥ 12px (option phrases 15–16px); tap targets ≥ 44px, choice cards ≥ 72px high.
- Keyboard: `1–4` / `A–D` select visible options, `Enter` activates the focused element, `:focus-visible` shows a 2px outline with 2px offset, no keyboard traps.
- Responsive: single-column stage on desktop and phone alike; ≤ 640px the speech bubbles widen (≤ 86% width) and choice cards go full-width single column. Actual render checks at 360px/390px are a build-phase requirement, not a source-code assumption.

## Sharing
- Results trajectory copy uses the Clipboard API; on non-secure contexts (`file://`) it degrades to a read-only text area with select-all manual copy. Sharing must never silently fail.

## Persistence (exactly one exception)
- In-memory state for the run; refresh restarts the night.
- `localStorage` stores **only three booleans**: which of the three endings have been unlocked (for the results-screen postcards). No progress, no scores, no rule text, no trick history — do not add more keys.
