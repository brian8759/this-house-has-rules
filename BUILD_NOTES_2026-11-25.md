# BUILD NOTES 2026-11-25 · L3 + door-screen UI fix

## Files changed
- `content.js`: R3-A…R3-D (verbatim from RULE_TABLE §1); Level L3 (4 tricks, Δ, glyphs, marks, amendment variants); `ui` strings; `combinations`; `playerName` on every patch; `gist` for R1-D (registered face only); endings `verdict`/`subtitle`.
- `game.js`: new door screen, folded board, one-line trick list, preview card, outcome/amendment/combo/result screens, L3 cape+collar costume, hover/select-then-commit input, state markers.
- `screenshots_2026-11-25/`: door1, door2, door3, door3sel (preview), patch, patch1, note (L3 ① underline), combo, end, endx.
- Not touched: L1/L2 rules, Δ values, flow, ending logic, `index.html`, `style.css`.
- Backups of the pre-change files: `/tmp/content.bak.js`, `/tmp/game.bak.js`.

## Self-check results (headless vm harness on the real engine + headless Chrome)
- All 64 trick combinations (4×4×4 across L1-L3) run title→ending with no errors or stalls. Meters match the expected Δ at every step. Effects apply only after the spotlight. Every run ends in a valid ending (all Ship, since max Ship is 50).
- Δ audit: L1 −15/+15, +25/0, +10/+5, −10/+10. L2 −15/+15, +20/0, +5/+10, +10/+5. L3 −10/+20, +15/+20, +5/+15, +10/+5. All pass.
- State markers (checked for each L3 trick):
  - ① `noteExists` + `l3GovernedBy=R3-A`, glyph 🟩.
  - ② `extraInstalled` + R3-B, glyph 🎃.
  - ③ no extra mark + R3-C, glyph 🟨.
  - ④ `doesntExist` + R3-D, glyph 🟥.
  - Markers are in `gState.marks`. The results screen shows a glyph row for the history (L1/L2/L3).
- All 12 rule texts in `content.js` match RULE_TABLE §1 character for character (script compares them).
- Rendering captured every drawn string. No placeholder or `PATCH-` text appears on screen.
- Wrapping check: no text in `CONTENT` is lost or cut when wrapped.
- Ending-screen contrast: the second paragraph now uses the body ink `#dce4d2` on `#11162f`, a ratio of 13.6. A pixel-sample histogram of the canvas confirms it (2708 px of that colour).
- L1/L2/L3 door screenshots are in the folder above.
- Interactive Brian-side play-through in a real browser is still advisable (not done here).

## Flagged: unspecified or conflicting in the design docs (nothing was invented)
1. **Short faces.** Part 2.1 asks for "ID + one-line gist" on POSTED cards. Invariant 12 and RULE_TABLE §8 allow only registered short faces, and the only registered one in L1-L3 is R1-D "Ask me first". Other cards show the ID plus "tap to read" (UI text). A `gist` field is wired in the data layer: fill it after SHORT_FACES.md is approved.
2. **Patch player-facing name.** The docs have no authored name. I used "Amendment to R*-*", built from the in-world word "amendment" plus the rule ID. Brian should confirm or replace it (`playerName` in `content.js`).
3. **L3 analysis lines for ②③④.** LEVELS gives only "The analysis pass is learning your handwriting" and "the patch pins the exact letter". The per-trick sentences I added are assembled from LEVELS facts only (confetti cannon, thirty-one flags, settings page described only in chat). They need Brian's review. For ① I render the underlined "the 'Future Ideas' note" (two underlines) with no further text. I left out the designer's "Yet." aside.
4. **Combination preview.** The only authored pair is R1-D × R2-B (iambic pentameter). I render it when both rules are in the house file. That is always true by L3 in the current content, so the preview always appears. The joke line is the LEVELS parenthetical lightly reworded. No other pair exists, and none was made up.
5. **Score formula in the dispatch.** "CHAOS 20 − SHIP 15 → −5" is arithmetically inconsistent. The engine score is Ship − Chaos, so the line reads "SHIP 15 - CHAOS 20 = NIGHT SCORE -5".
6. **Ending subtitle.** Only Ship has one ("Ghost Ship", from its existing title). Trick and Treat show the verdict alone, since there is no authored subtitle.
7. **"creak."** The L3 hook omen is a single dim line "creak." in the outcome panel only, with no explanation.
8. **Door narration split.** The door screen shows the title and `doorBlurb` only. The L3 `doorBlurb` is the LEVELS "Door:" line. The `task` text moved into the outcome panel ("THE JOB"). The L3 `task` is the scene text with the 🏆 emoji dropped at render, since the pixel font has no emoji.
9. **Trajectory wall.** There was none before. I added a minimal glyph row of L1/L2/L3 to the results screen, with no new copy.
10. **Touch handling.** I removed the duplicate `touchend` handler, because it double-fired with `pointerdown` and would have broken select-then-commit.
11. **Commit gesture.** Mouse: hover previews, click plays. Touch/keyboard: the first press previews the rule, the second (or Enter) plays.
12. **Tap targets.** Trick rows are 12 canvas px high, about 24-29 px at common sizes, below the 44 px floor in tech.md. Part 2 required one-line rows. Revisit if needed.
13. **Not built (out of scope):** L4-L6, the hook's behaviour, the exemption card. Placeholders stay in the data layer only. The Treat keepsake was never rendered.
14. **Credit guard.** No credit tracking is available to me here. This was one round.
