<!-- This House Has Rules — Spec v4 · 2026-10-31。每个任务标注其满足的 requirements 条目；Kiro 机制（spec 门禁 / Analyze Requirements / PBT / hooks / steering）是任务本身的一部分，不是流程装饰。 -->
# Tasks — This House Has Rules

Build order: spec hygiene first (the file checks itself before it builds anything), then engine core, then a playable vertical slice (L1 → L4 → L6) proving correction, amendment, and audit *before* the full six levels are built out. Tasks within a phase-wave are independent and may run in parallel in Kiro; phases are sequential gates — a phase starts only when the previous phase's gate is approved by Brian.

## Phase 0 — Scaffold (Session 1)
- [ ] Create public GitHub repo `this-house-has-rules` with MIT LICENSE _(§8.3)_
- [ ] Copy `/.kiro` into repo root; verify `.gitignore` does not exclude `.kiro` (no `.gitignore` is fine) _(§8.3)_
- [ ] Add `GAME_DESIGN.md`, `LEVELS.md`, `RULE_TABLE.md`, `V4_CONCEPT_BRIEF.md` and the `assets/` set (with `ASSETS_README.md`) to the repo _(§6.1)_
- [ ] Vibe-prompt the static scaffold: `index.html` + `style.css` shell of the **storybook stage** — house-exterior plate as the door scene, ghost placeholder from the character asset, cloud slot, corkboard with the house file's first cards, night-map strip, one trick-card row. No editor chrome, no numeric meters, no baked-in text in any image _(§6.1, §6.2)_
- [ ] Commit #1 includes `/.kiro` — verify on the GitHub web UI that `.kiro` is visible in the repo tree and MIT shows in About _(§8.3)_

## Phase 1 — Spec hygiene (Kiro checks the file before the file builds the game)
- [ ] Run **Analyze Requirements** on this spec (requirements §1–§8): work through every two-option clarifying question it returns; write the answers back into `requirements.md`; keep the run's findings list in the PR description as build evidence _(§8.3)_
- [ ] Confirm every correctness property in `design.md` (CP-1…CP-9) traces to a numbered requirement; add or fix properties until the trace is complete — these properties are the PBT contract for Phase 5 _(§8.3)_
- [ ] Freeze the trigger-type assignment for every canonical card (initial file + per-level entries) as design data; where an assignment exposes a contradiction with RULE_TABLE §5's pairs, stop and surface it — do not resolve it silently _(§2.1, §2.5)_
- [ ] **Gate:** Brian approves requirements + design before any engine code is written

## Phase 2 — Engine core (spec tasks, dependency waves)
- [ ] Implement the state object + state machine per `design.md` (screens + per-level beats + amendment/audit/finale) _(§1.1, §1.2)_
- [ ] Implement the house file store (verbatim texts + trigger types + ordered entry into force, patches included) and the run-history recorder _(§2.1)_
- [ ] Implement the trigger resolver as a pure function per `design.md`, incl. the priority registry and `fileMatch` door patterns; hook traps as outcome-layer data _(§2.2, §2.4, §2.5, §2.6)_
- [ ] Implement `applyEffects` (single clamp path, run-history recording, Trick latch) _(§5.1, §5.2)_
- [ ] Implement ending resolution as a pure function per `design.md`, with the three `localStorage` unlock booleans as the only persistence _(§5.3, §8.2)_
- [ ] Implement cloud/sky band mapping + the single `aria-live` narration region _(§5.4, §7.1)_

## Phase 3 — Vertical slice: L1 → L4 → L6
- [ ] Port Intro + L1 content into `content.js` (verbatim from LEVELS v4 / RULE_TABLE); full loop playable: door → trick → the fired rule spotlit verbatim (or a clean pass-through) → outcome with the fixed feedback sequence → the L1 amendment beat pinning a patch that names the trick actually used _(§1.2, §2.3, §3.1, §3.2)_
- [ ] Port L4 with its precedence registrations live: two candidate rules at one door, the registry firing one first, the M4 line as the file's own tie-breaker; the circumstance (deadline) rendered as a scene object, never a card _(§2.5)_
- [ ] Implement the audit end-to-end on recorded history: best-trick selection, deterministic shrink against recorded file snapshots (same resolver as play), verdict presentation; a night with no successful trick produces the file-itself verdict _(§4.1, §4.2)_
- [ ] Implement Say It Back for the R1-D line (gap sentence + F1–F3 verbatim from RULE_TABLE §4.3; completion executes its concrete action once, moves no meters) and the player's results screen skeleton (Spec Score, counterexample pairing, trajectory copy with fallback, postcards, file replay) _(§4.3, §4.4, §6.3)_
- [ ] Playtest the slice: a stranger passes the 3-second test on the intro and on a correction moment ("what did the ghost try, what stopped it"); one full slice run reaches an ending

## Phase 4 — Full content + the guard hook
- [ ] Port L2, L3, L5 content (verbatim), including: L3's planted note and its L5 jurisdiction collision, hook-trap outcomes keyed to save/push events with their faint omens, and all amendment beats keyed per trick _(§2.6, §3.3)_
- [ ] Wire the build-side hook: `.kiro/hooks/content-guard.json` (`PostFileSave` on `content.js` → `scripts/validate-content.mjs`) — the script fails the save loudly if any card in `content.js` lacks a canonical ID or differs from RULE_TABLE text; demonstrate it once by deliberately mistyping a card and watching it get caught _(§2.1, §8.3)_
- [ ] Author the already-mechanically-fixed content items whose copy exists in the design package; where the package leaves copy open (amendment patch texts per RULE_TABLE §4.1; F-variants for the R1-A/B/C Rule 1 lines; exemption card copy), implement the mechanic with the registered placeholder and flag it — never improvise the copy（待 Brian 定清单见 steering/game-rules.md 文末）_(§3.1, §4.3)_
- [ ] Implement the costume arc (chapter markers only, identical on every route) and the expression states incl. the possessed state at Chaos ≥ 81 _(§6.4)_
- [ ] Implement badges (display-only) and the replay actions per GAME_DESIGN (v4); seen performances skippable on replay _(§6.3)_
- [ ] Full playthroughs of the sample paths in GAME_DESIGN (v4) — each reaches its documented landing and ending

## Phase 5 — Verification (no external claim outruns this phase)
- [ ] Run **Spec correctness (PBT)** from this spec in Kiro: properties CP-1…CP-9 against the real engine; every failure's shrunk counterexample is either fixed (spec, implementation, or test — with the choice recorded) or filed as a known defect in the PR; PBT tasks are optional by default in Kiro — here they are a submission gate, not an option _(§8.3)_
- [ ] **Exhaustive enumeration**: run the full discrete space (per-level trick picks × amendment branches × 3 completions) against the real resolution code — endings mutually exclusive and exhaustive, clamp bounds, latch behavior, badge reachability, all three endings reachable; freeze the numeric thresholds in the design package's canon only on this evidence _(§5.3)_
- [ ] Rule-source audit: `scripts/validate-content.mjs` clean over the final `content.js`; every on-screen text traced to the rule table or the circumstances list — no orphan text _(§2.1)_
- [ ] Render-collision checks at 360px / 390px widths on every screen (actual rendering, not source inference); contrast measured per functional text pair (≥ 4.5:1); type floors checked _(§7.2)_
- [ ] Full stranger playtest (separate from the 3-second test): comprehension, run time ~3 min, replay intent — including whether players can state, unprompted, which sentence stopped them at least once _(§1.2)_
- [ ] Zero-external-requests check in devtools network tab; offline playtest from `file://`; clipboard fallback path tested _(§8.1, §6.3)_

## Phase 6 — Polish & submission package
- [ ] Motion budget audit: one living thing per screen (the ghost); decorative loops frozen; spring easing confined to card/ghost beats; `prefers-reduced-motion` pass _(§7.2)_
- [ ] Copy proofread against LEVELS (v4) / RULE_TABLE — no silent rewrites, no invented rule cards, no invented patch copy
- [ ] README finalized (the Kiro story section tells the real build story, incl. the Analyze Requirements findings and one shrunk PBT counterexample)
- [ ] Deploy to a public static URL (GitHub Pages is fine) and verify the live build end-to-end
- [ ] Demo video recorded per SUBMISSION_KIT.md shot list (< 3:00, public YouTube)
- [ ] Kiro usage write-up completed (see SUBMISSION_KIT.md — the isomorphism argument + honest framing)
- [ ] Devpost submission filled and submitted before **Dec 4, 2026, 14:00 PT** — category: Costume Contest; aim for Dec 2
- [ ] Social post published starting with `#KiroweenHackathon26`; blog write-up published if pursuing the Blog bonus
