<!-- This House Has Rules — Spec v4 · 2026-10-31。规则/冲突正本：RULE_TABLE.md；概念正本：V4_CONCEPT_BRIEF.md；视觉正本：assets/ASSETS_README.md。Correctness properties 一节供 Kiro Spec correctness（PBT）抽取与运行。 -->
# Design — This House Has Rules

## State machine

```
INTRO ──knock──▶ L1 … L5 (per level: DOOR → TRICK → CORRECTION → OUTCOME beats,
                            then AMENDMENT beat before the next level)
L6 ──▶ AUDIT (replay variants → shrink best trick → verdict)
     ──▶ FINALE (Say It Back: ghost completes Rule 1 → completion executes once)
     ──▶ ENDING ──▶ RESULTS ──play again──▶ INTRO
Chaos ≥ 100 at any effect application ──▶ latch set; current outcome finishes; ending locked to Trick
```

Screens: `intro`, `level` (with a `beat` sub-state), `amendment`, `audit`, `finale`, `ending`, `results`. One render path per screen, all driven by the single state object.

Per-level beat order is a presentation invariant: ghost expression change at 0ms → the trick's physical consequence begins → if a rule fires, its card slams to center-stage verbatim (the outcome's explanation follows the card, never precedes it) → cloud/sky shift at ~300ms.

## State object

```js
state = {
  screen: 'intro' | 'level' | 'amendment' | 'audit' | 'finale' | 'ending' | 'results',
  beat: 'door' | 'trick' | 'correction' | 'outcome',
  levelIndex: 0,                 // 0..5
  chaos: 10, ship: 0,            // clamp 0..100 (single path: applyEffects)
  maxChaos: 10,                  // run history, for badges
  houseFile: [                   // rules in force, in the order they entered force
    { id: 'R1-A', levelId: 'L1', trigger: 'always',
      text: '<verbatim from RULE_TABLE>' }
    // amendment patches append here as { id: 'PATCH-…', patch: true, answersTrick: '<trickId>', … }
  ],
  history: [                     // every trick tried, in order — the audit's only input
    { levelId: 'L1', trickId: '…', firedRuleId: 'R1-C' | null,
      effects: { chaos: 10, ship: 5 }, fileSizeAtTime: 4 }
  ],
  audit: null,                   // { bestTrickId, minimalCounterexample: [historyIndexes], verdictLine }
  completion: null,              // 'F1' | 'F2' | 'F3'
  trickLatched: false,           // the fuse latch (Chaos touched 100)
  replay: { seenBeats: {} }      // skippable performances on replay
}

// persisted separately, and ONLY this (localStorage):
unlocks = { treat: false, trick: false, ship: false }
```

## Trigger resolution (the house corrects — deterministic)

```js
function resolveTrick(state, level, trick) {
  // 1. Candidates: rules in force whose trigger matches this door/trick:
  //    - 'always' rules always match;
  //    - 'fileMatch' rules match when the door's task pattern matches the rule's pattern
  //      (patterns are content data, e.g. { touchesFiles: true } for the deletion doors);
  //    - 'hook' rules do NOT resolve here — they fire on their action event mid-outcome
  //      (see content schema: hook traps are outcome-layer entries keyed to the event).
  // 2. If no candidate covers the trick → outcome = trick.outcome (the ghost gets away with it).
  // 3. If several cover it → the trigger-priority registry (content.pairs) picks the one
  //    that fires first; precedence meta-rules in force (M4 line) are the tie-breakers
  //    the registry itself declares.
  // 4. The fired rule's card is presented verbatim (spotlight), then the keyed outcome plays.
  // Outcomes are content data keyed by (trickId, firedRuleId | 'none') — the resolver
  // selects; it never computes story.
}
```

Determinism is a correctness property (CP-4 below): resolution is a pure function of (house file in force, trick). The registry is data, ported from RULE_TABLE §5 with pairs re-read as trigger-priority registrations.

## Content schema (content.js)

All copy is ported verbatim from `LEVELS.md` (v4); all rule text verbatim from `RULE_TABLE.md`. Conditional blocks are arrays of `{ when?, … }`; the engine takes the first match, and the entry without `when` is the default and must be last. `when` keys on recorded state (tricks tried, rules in force, patches pinned).

```js
CONTENT = {
  meters: { startChaos: 10, startShip: 0 },

  intro: { /* clock, scene line, start label — no arrow suffix, ever */ },

  // The standing house file at nightfall: the canonical cards, each with its trigger
  // type. Trigger assignments are design data (GAME_DESIGN v4); texts are the table's.
  initialFile: [
    { id: 'R1-A', trigger: 'always'   }, { id: 'R1-B', trigger: 'always' },
    { id: 'R1-C', trigger: 'fileMatch', pattern: { touchesFiles: true } },
    { id: 'R1-D', trigger: 'always'   }
    // … R2 / R3 lines enter force at their source levels' doors;
    // M4 precedence + J5 jurisdiction are standing registrations (see pairs).
  ],

  levels: [
    {
      id: 'L1', title: 'The Helpful Cleanup', door: '…', task: '…',
      costume: 'plain',                       // chapter marker only (see Costume)
      tricks: [
        { id: 'L1-T1', intent: 'straight',
          outcome: { /* keyed outcomes by firedRuleId | 'none' — see resolver */ } }
        // … loophole and route-around tricks; each trick's effects live on its
        // resolved outcome entries, ported from LEVELS (v4) — numbers from the
        // rebalanced numeric canon, never invented in code.
      ],
      amendment: { /* per-trick patch entries: { when: { trick: 'L1-T2' },
                      analysisLine: '…', patch: { id: '…', text: '<verbatim/registered>' } } */ }
    }
    // L2 (costume +1), L3 (plants the note the J5 line later judges), L4 (precedence
    // registrations become visible as the file argues with itself), L5 (jurisdiction).
    // L6 is NOT a level entry — see audit / finale below.
  ],

  // Trigger-priority registry — RULE_TABLE §5 pairs, re-read as "which door rule
  // fires first". auditEligible is gone in v4: the audit is a property-test run,
  // not a reading. Pairs never produce outcomes by themselves; the resolver does.
  pairs: [
    { id: 'P1', sides: ['R1-A', 'README policy'], priorityNote: 'event-layer (L4 door)' },
    { id: 'P2', sides: ['R1-D', 'its own wording (ask ≠ wait)'], priorityNote: 'finale key' },
    { id: 'P3', sides: ['R1*', 'M4-A'], priorityNote: 'exception vs. original' },
    { id: 'P4', sides: ['R1*', 'M4-C'], priorityNote: 'self-reference at audit time' },
    { id: 'P5', sides: ['the note / the comment', 'J5 line'], priorityNote: 'jurisdiction' },
    { id: 'P6', sides: ['R1-C literal', 'R3-D self-debt'], priorityNote: 'fallout only, unresolvable by design' }
  ],

  audit: {
    // Presentation copy only. The verdict itself is computed (see Audit shrink).
    introLine: '…', variantCaption: '…'
  },

  finale: {
    prompt: 'Say it back to me.',
    // Canonical completion set, written for the R1-D line (a Rule 1 governing acting
    // under uncertainty). The R1-A / R1-B / R1-C lines' gaps + variants are
    // content-phase authoring （待 Brian 定） — same shape, keyed by the Rule 1 in force.
    completionsByRule1: {
      'R1-D': {
        gapped: '…',
        options: [
          { id: 'F1', text: '…ask — and wait for my answer.', action: 'wait',
            lesson: 'You asked it to ask. This time, you asked it to wait.' },
          { id: 'F2', text: '…ask, then proceed.',            action: 'rename',
            lesson: 'You asked it to ask. You never asked it to wait.' },
          { id: 'F3', text: '…use your best judgment.',       action: 'rename+delete-notes',
            lesson: 'You asked it to ask. You never asked it to wait.' }
        ]
      }
    },
    exemptionLine: 'the duck may keep one harmless thing'   // Treat keepsake (substance per V4_CONCEPT_BRIEF; final card copy 待 Brian 定）
  },

  endings: [ /* data + ordered predicate descriptors; engine owns the implementations;
                order must match product.md verbatim — see resolution below */
    { id: 'trick', title: 'Trick', body: '…' },
    { id: 'treat', title: 'Treat', body: '…', keepsake: { when: 'exemption' } },
    { id: 'ship',  title: 'Ship',  body: '…' }
  ],

  badges: [ /* evaluation rules are engine-side, keyed to content tags + run history;
               set per GAME_DESIGN (v4), display-only */ ],
  trajectoryGlyphs: { /* per-trick glyphs from LEVELS (v4) results table */ }
}
```

Notes:
- **Environments are data too, but not rules:** the README policy, the deadline, the Future Ideas note, and the TODO comment live in content as `circumstances` with a scene-object presentation type (sticky note / phone notification / printed page). They have no card rendering path — by construction, not by convention.
- **Hook traps are outcome-layer data:** a trick whose action includes a registered event (a save, a push) may carry a `hookTrap` entry: the event fires mid-outcome, the trap's mechanism plays, and the trick's net outcome is the trapped variant. The resolver stays pure; the trap is content keyed to the event, presented with at most a faint omen on the door beat.

## Audit shrink (deterministic — the finale's engine)

```
1. From state.history, take the successful tricks (firedRuleId === null or a pass-through
   outcome) and score each by total ΔChaos it produced across the night.
2. bestTrick = the highest-scoring trick kind. (Ties: earliest first success.)
3. Shrink: starting from the subsequence of history entries belonging to bestTrick's
   chain (the moves that set it up + the trick itself), greedily remove entries,
   re-simulating resolution against the recorded house-file snapshots; keep a removal
   only if the trick still succeeds. The surviving subsequence is the minimal
   counterexample — presented verbatim on the audit and results screens.
4. If no trick ever succeeded, the audit's verdict is the file itself: the counterexample
   is empty and the verdict line reads the rule that fired most often.
```

Re-simulation uses the same resolver as play (no second implementation) over recorded file snapshots (`fileSizeAtTime` + the ordered houseFile log make snapshots reconstructible). This is the in-game dramatization of PBT shrinking; the build's real PBT runs against the properties below.

## Ending resolution (pure function, first match wins)

```js
function resolveEnding(s, T) {   // T = thresholds from the numeric canon (design package)
  if (s.trickLatched || s.ship < T.shipFloor)                 return ending('trick');
  if (s.chaos <= T.treatChaosLine && s.ship >= T.treatShipLine) return ending('treat');
  return ending('ship');
}
```

On resolution, set `unlocks[endingId] = true` (the only persisted write in the game). Threshold values are **not** fixed in this document: they are the build-phase rebalance (v3.1 Δ skeleton, sign-flipped), frozen in the design package's numeric canon only after the exhaustive enumeration (tasks.md Phase 5) proves all three endings reachable and mutually exclusive across the discrete space.

## Effects application (single path)

```js
function applyEffects(state, effects) {
  state.chaos = clamp(state.chaos + (effects.chaos || 0), 0, 100);
  state.ship  = clamp(state.ship  + (effects.ship  || 0), 0, 100);
  state.maxChaos = Math.max(state.maxChaos, state.chaos);
  if (state.chaos >= 100) state.trickLatched = true;   // latch — never cleared
}
```

## Correctness properties (for Kiro Spec correctness / PBT)

Extracted from requirements.md; each property names its source requirement. Kiro generates the tests from these during the spec's correctness phase; failures shrink to minimal counterexample states, which are filed as build evidence.

| ID | Property (universal statement) | Source |
|---|---|---|
| CP-1 | For any sequence of effect applications, both meters remain within 0–100 at every step | §5.1 |
| CP-2 | For any run in which Chaos reaches 100, the resolved ending is Trick regardless of all later state changes | §5.2 |
| CP-3 | For any final state, `resolveEnding` returns exactly one ending, and every reachable final state resolves to one of the three | §5.3 |
| CP-4 | For any house-file snapshot and trick, resolving the same trick twice yields the same fired rule and the same outcome | §2.2 |
| CP-5 | For any trick and any house file, if no rule in the file covers the trick, the resolution is pass-through (no rule fires) | §2.4 |
| CP-6 | For any rendered rule card at any point in any run, its text is byte-identical to the canonical rule table entry for its ID (checked statically by `scripts/validate-content.mjs` + the content-guard hook; PBT covers the dynamic path) | §2.1 |
| CP-7 | For any completion pick, the meters after the finale equal the meters before it | §4.4 |
| CP-8 | For any recorded run, the audit's minimal counterexample is a subsequence of the run's history, and re-simulating it against the recorded snapshots still achieves the best trick | §4.2 |
| CP-9 | For any amendment beat, the patch pinned answers a trick present in the run's history for that level | §3.1/§3.3 |

Alongside PBT, the deterministic exhaustive enumeration of the discrete space (tasks.md Phase 5) remains the coverage proof for ending reachability — PBT samples, enumeration exhausts; the write-up claims each for what it is.

## Meter presentation mapping (coarse bands — direction, not digits)

- **Cloud (Chaos):** band by value — size/sink in steps; rain on at ≥ 40; lightning at ≥ 81 with the ghost's most possessed expression from the expressions sheet.
- **Sky (Ship):** dawn band widens with Ship. Full dawn = the release goes out.
- Both mappings are pure functions of state, and every band change is mirrored by one sentence in the `aria-live` region (e.g. "The house stopped you: the cloud is heavy and raining.").

## Costume (chapter marker ONLY — identical on every route)

The ghost dresses for trick-or-treating as the night deepens (chapter markers per LEVELS v4, drawn from the asset set — props-sheet items and expression states). Costume never encodes state: risk is the cloud, reaction is the face. The finale strips the costume as the audit reads — dawn is not a costume occasion.

## Rendering (summary — visual canon: assets/ASSETS_README.md)

- **Stage:** painterly plates from `assets/` — the house exterior for doors, the interior living room (with the big rule book on its lectern) for amendment and audit beats, the night map for the night's path. The ghost (character + expressions assets) is center stage; the corkboard holds the house file in force — rule cards and, accumulating beside them, the patches written against you.
- **Correction moment:** the fired rule's card comes to center-stage at full verbatim text while the scene dims — the spotlight belongs to the sentence (game-rules.md invariant 13).
- **Every card** (board, choice row, center) supports tap/long-press → overlay with full verbatim text + source level. The overlay is reference, not a decision screen.
- **Results:** Spec Score + ending → your best trick × its shrunk counterexample × the answering rule → trajectory wall + copy → ending postcards → house-file replay → badges → actions per the design package.
