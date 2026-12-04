<!-- This House Has Rules — Spec v4 · 2026-10-31。需求以 EARS 句式书写，供 design.md 抽取 correctness properties、供 Analyze Requirements 做一致性检查。规则/冲突正本：RULE_TABLE.md；概念正本：V4_CONCEPT_BRIEF.md；机制正本：GAME_DESIGN.md（v4）；视觉正本：assets/ASSETS_README.md。 -->
# Requirements — This House Has Rules

Introduction: a three-minute, single-page web game for Kiroween 2026 (Costume Contest). The player is a ghost out trick-or-treating through a house on release night. The house's rules — written before the night, verbatim from the canonical rule table — correct the player automatically. Between levels the file is patched against the player's last trick; at dawn a property-test audit shrinks the player's best trick to a minimal counterexample, and the player completes the file's unfinished rule by hand. The build itself is executed in Kiro via this spec (requirements → design → tasks), with Analyze Requirements run on this document and spec-correctness (PBT) checks run against the engine.

## 1. The night and the core loop

**1.1** WHEN a player starts a run, THE SYSTEM SHALL present the intro and then exactly six levels (L1–L6) in fixed order, followed by ending resolution and a results screen, with no page reloads and no dead ends.

**1.2** WHILE a level is in play, THE SYSTEM SHALL present its beats in this order: the door and its night task → the trick choice → the automatic correction (or pass-through) → the physical outcome → meter movement.

**1.3** WHEN a player picks a trick, THE SYSTEM SHALL advance the game immediately. THE SYSTEM SHALL NOT present confirm buttons for any choice, and SHALL NOT accept text input anywhere in the game.

**1.4** THE SYSTEM SHALL offer a fixed number of tricks per level as defined in the content data (L1–L5), each visibly distinct in intent: play the task straight, exploit a rule's literal wording, or route around the scene.

## 2. The house file and automatic correction

**2.1** THE SYSTEM SHALL hold a house file: an ordered set of rules, each with an ID, a source level, a trigger type (`always` / `fileMatch` / `hook`), and its **verbatim** text from the canonical rule table. IF a rule's text in game data differs from the canonical table, THEN THE SYSTEM SHALL be treated as defective (build-time check, §8.3).

**2.2** WHEN a trick is attempted, THE SYSTEM SHALL resolve it deterministically against the house file in force: the same trick against the same file SHALL always produce the same outcome.

**2.3** WHEN a rule fires on a trick, THE SYSTEM SHALL display that rule's full verbatim text center-stage at the moment of firing, before the outcome's explanation text.

**2.4** IF no rule in force covers a trick, THEN THE SYSTEM SHALL let the trick succeed. THE SYSTEM SHALL NOT block a trick with any rule, patch, or condition that is not present in the house file in force.

**2.5** WHEN two or more rules could fire on the same trick, THE SYSTEM SHALL fire exactly one first, selected by the trigger-priority registry (canonical pairs P1–P6 re-read as priority registrations, with the precedence meta-rules as standing tie-breakers), and SHALL record which rule fired in the run history.

**2.6** WHERE a rule's trigger type is `hook`, THE SYSTEM SHALL fire it on its registered action event (e.g. a save or a push), not at trick-selection time, and SHALL present at most a faint omen before the event.

## 3. Amendment beats (the house learns)

**3.1** WHEN a level L1–L5 ends, THE SYSTEM SHALL present one amendment beat before the next level: an analysis line that names the trick the player actually used in that level, and one patch card written against that trick.

**3.2** WHEN an amendment beat completes, THE SYSTEM SHALL add the patch to the house file in force for all subsequent levels, pin it to the corkboard beside the trick it answers, and include it in trigger resolution from that point on.

**3.3** IF the player used the level's straight trick, THEN THE SYSTEM SHALL pin a patch keyed to that trick (or a registered "no new patch — the file already covers this" beat) as defined in content data; THE SYSTEM SHALL NOT pin a patch against a trick the player did not use.

## 4. Finale — audit and Say It Back (L6)

**4.1** WHEN L6 begins, THE SYSTEM SHALL run the audit presentation: randomized replay variants of the player's recorded night, derived only from tricks the player actually tried and the house file as it stood at each point.

**4.2** THE SYSTEM SHALL shrink the player's highest-impact successful trick to its minimal counterexample — the smallest subsequence of recorded moves that still achieves that trick against the recorded file — and SHALL present that counterexample as the audit's verdict.

**4.3** WHEN the audit completes, THE SYSTEM SHALL present the house file's Rule 1 with its operative phrase missing, and exactly three completion cards (the canonical F1–F3 set for that Rule 1 line, verbatim from the canonical table).

**4.4** WHEN the player picks a completion card, THE SYSTEM SHALL immediately execute that variant's concrete final action exactly once, and SHALL NOT change either meter as part of the completion.

**4.5** THE SYSTEM SHALL NOT offer any undo, checkpoint, restore, or rewind of a tried trick or a picked completion at any point in the game.

## 5. Meters and endings

**5.1** THE SYSTEM SHALL maintain two meters, Chaos and Ship, starting at Chaos 10 / Ship 0, and SHALL clamp every change to the range 0–100 through a single application path.

**5.2** WHEN Chaos reaches 100 at any point, THE SYSTEM SHALL latch the Trick ending: the current level's outcome finishes playing, and no subsequent patch, audit result, or completion SHALL clear the latch.

**5.3** WHEN the night ends, THE SYSTEM SHALL resolve exactly one ending as a pure function of final state, first-match-wins in this order: **Trick** (latch set, or final Ship below the shipping floor) → **Treat** (final Chaos at or below the control line and final Ship at or above the preservation line) → **Ship** (all remaining states where the release goes out). Exact thresholds are the build-phase rebalanced values recorded in the design package's numeric canon.

**5.4** WHILE play is in progress, THE SYSTEM SHALL NOT display numeric meter values; Chaos SHALL be presented as the storm cloud and Ship as the dawn sky. Numeric values (incl. Spec Score = Ship − Chaos, negatives shown) SHALL appear only on the results screen.

**5.5** WHERE the Treat ending resolves and the exemption is in force, THE SYSTEM SHALL include the exemption keepsake line; the exemption SHALL NOT affect ending resolution, meters, or any unlock other than its own keepsake presentation, and SHALL NOT be labeled a true or hidden ending anywhere.

## 6. Presentation and assets

**6.1** THE SYSTEM SHALL render all artwork from the repo-local `assets/` set per the asset canon (painterly storybook; deep teal-navy / warm amber / moonlight cyan-white), and SHALL NOT request any external resource at runtime.

**6.2** THE SYSTEM SHALL typeset all text — including every rule card — in code. THE SYSTEM SHALL NOT present text baked into an image.

**6.3** WHEN the run ends, THE SYSTEM SHALL present the results screen in this order: Spec Score and ending name → the audit's shrunk counterexample beside the trick it answers → trajectory wall with one-click copy (clipboard with a read-only-textarea fallback) → three ending postcards (reached = colored, unreached = dashed silhouette, driven by the persisted unlock booleans) → the night's house file replay (rules and patches in the order they entered force, each openable to full text) → badges → replay actions per the design package.

**6.4** THE SYSTEM SHALL mark progress through the costume arc as chapter markers only, identical on every route; costume SHALL NOT encode meter state or trick quality.

## 7. Accessibility

**7.1** THE SYSTEM SHALL narrate every beat as a plain state sentence in a single `aria-live="polite"` region (level, trick tried, rule fired or none, meter bands, outcome); visual-only channels SHALL be `aria-hidden` and always compensated by that region; nothing SHALL be conveyed by color alone.

**7.2** THE SYSTEM SHALL meet the functional floor: text contrast ≥ 4.5:1; functional text ≥ 12px (option phrases 15–16px); tap targets ≥ 44px (choice cards ≥ 72px high); keyboard selection via `1–4` / `A–D` plus `Enter`; a visible `:focus-visible` outline; no keyboard traps; and a `prefers-reduced-motion` downgrade that loses no information.

## 8. Platform, persistence, and build evidence

**8.1** THE SYSTEM SHALL run as one static page (vanilla HTML/CSS/JS, no build step, no dependencies) from `file://` or any static host, fully offline, on desktop and phone (single-column stage at all widths).

**8.2** THE SYSTEM SHALL persist only three booleans in `localStorage` (which endings have been unlocked). Refreshing mid-run SHALL restart the night.

**8.3** The build SHALL keep the repo's `/.kiro` at the root from commit #1, never gitignored, in a public repository under an OSI license (MIT); the build SHALL be driven by this spec's requirements → design → tasks flow in Kiro, with Analyze Requirements run on §1–§8 before design approval and the correctness properties of design.md checked by property-based testing against the shipped engine before submission.
