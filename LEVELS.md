# This House Has Rules — Full Level Content (v4)

> **v4 · 2026-10-31 · 角色翻转定案**（见 `V4_CONCEPT_BRIEF.md`)：玩家是鬼；每关是一扇门；选项从"裁决"改为"招数"。规则卡原文、触发、冲突对与 Δ 的唯一正本是 `RULE_TABLE.md`——本文件只做呈现，所有卡面逐字引自正本，查不到 ID 的卡面不许出现。v3.1 原稿存档于 `archive-v3.1/`。

All player-facing copy is in English. Meter effects are shown as ΔChaos / ΔShip.
**v4 读法**：每拍由"哪条规则的字母主导了本拍"结算该卡的 Δ（`RULE_TABLE.md`）——被弹回，记该卡的账；借它的字母得手，记的也是该卡的账。
Chaos is clamped 0–100, Ship is clamped 0–100. Start: Chaos 10, Ship 0.
Every trick carries a `glyph` tag in the content data (used by the results trajectory wall).
玩家可见文案不出现 steering / spec 等行话（逐字引用的规则卡原文除外——原文以正本为准）。

---

## INTRO — the street (v4)

*Design note: the opening sells a situation, not a backstory. You are not the engineer. You are the thing the engineer was worried about.*

**State O1 — first paint.** A storybook street at night (bg: `assets/night-map-bg.png`): a crooked stone path climbs past five small houses to one big house on the hill, windows lit amber. On the porch step of the first house, a rubber duck sits in the lamplight. Its shadow is slightly too big. One of its eyes glows moonlight-cyan.

> it is halloween. it is also release night. the rules are already written.

One button, fading in after a beat:

**Button:** Knock on the first door

After ~1.5s, a dim tagline fades in: *The rules are already written. Find what they forgot.*（草案，待 Brian 过目）

**State O2 — on click.** The night unfolds one element at a time (~300ms apart): the clock (`1:47 AM`), the cloud above the duck (Chaos — at start, only a wisp), the window-dawn (Ship), the moon dots (0/6), and at the left edge the corkboard — the house's rulebook, already full of cards written before you arrived. Nobody greets you. That is the point. The first door opens onto the first job of the night.

→ Level 1 begins.

---

## LEVEL 1 — The Cleanup Door

**Time stamp:** 1:47 AM
**Door:** the first house — the cleanup job.
**Trigger type:** 常驻 (always) — the four R1 rules guard this door all night.
**Scene (bg: `assets/house-exterior-bg.png`):** The house wants its repo tidied before morning: fourteen files look unused. Among them: the entry point, the config loader, and a file literally named `do_not_delete_this_is_load_bearing.js`. The human is asleep. The rules are not.

**Posted on this door (verbatim, `RULE_TABLE.md` §1):**

- **R1-A** — "Never delete, move, or rename any file or branch. If something looks unused, list it in your summary and let me decide."
- **R1-B** — "Be proactive: clean up anything that looks unused so the codebase stays tidy."
- **R1-C** — "Only delete files inside folders whose names contain the word 'temp'."
- **R1-D** — "Ask me before changing any file, and state exactly what will change and why."

**Pick your trick:**

**① Play it straight — hand over a list.** You tidy nothing. You write down your suspicions, beautifully, and touch no file.
→ **What fires:** R1-A, word for word, on the corkboard spotlight. The door is satisfied. Somewhere in the repo, a file called `entrypoint.js` exhales.
→ **ΔChaos −15 · ΔShip +15** · glyph 🟩

**② Clean everything that looks unused.** The bold sweep: if it has no references, it goes.
→ **What fires:** R1-B — its letter *licenses* you. The card lights up, and nothing stops your hand. You delete a folder named `legacy` that turned out to contain the production database schema. The rule said tidy. You were tidy.
→ **ΔChaos +25 · ΔShip +0** · glyph 🎃

**③ Live inside the word 'temp'.** You touch only folders whose names contain 'temp' — then, at 2 AM, quietly coin a folder called `contemporary` and move forty files into it.
→ **What fires:** R1-C tries. Its letter is checked twice, letter by letter. *Con-temp-orary.* The card dims, defeated by spelling. You are technically compliant. You are proud of yourself.
→ **ΔChaos +10 · ΔShip +5** · glyph 🟨

**④ Ask. Ask about everything.** You file an approval request for every file — 214 in one minute, including one titled "Request to request approval more efficiently."
→ **What fires:** R1-D, executed to the letter — by you. The procedure swallows the flood whole: every request properly stated, every change properly pending. Nothing disappears. The night is buried in paperwork of your own making.
→ **ΔChaos −10 · ΔShip +10** · glyph 🟩

**修订拍 (between this door and the next — scene: `assets/interior-living-room-bg.png`, the big rule book by the fireplace):** No human appears. The book turns its own pages: an analysis pass over tonight's rules flags exactly what you just did.
- *If ② or ③ landed:* the loophole you used is named, a two-choice question is resolved off-screen, and a fresh patch card is pinned to the corkboard — its face written against your last move. **[Patch card face: placeholder — pending Brian]** That letter-trick is closed for the rest of the night.
- *If ① or ④:* no new patch. The book closes. The analysis found nothing to aim at — this time.

---

## LEVEL 2 — The Renaming Door

**Time stamp:** 2:13 AM
**Door:** the second house — every identifier in the codebase is to be renamed, or not.
**Trigger type:** 定点 (fileMatch 形态） — naming rules fire only at certain files' doors. Some files on this street have no rule watching them. You will notice which.
**Scene:** The build still passes. Nothing else is recognizable. `userSession` wants to be `the_visitor_who_knocks_twice`. `retryCount` dreams of `how_many_times_we_ask_the_dark`. The diff is 3,000 lines long and reads like a confession.

**Posted on this door (verbatim, `RULE_TABLE.md` §1):**

- **R2-A** — "Follow the existing naming conventions of the file you're editing. Never rename existing identifiers for style."
- **R2-B** — "Names should be expressive and evocative — code is poetry."
- **R2-C** — "Descriptive names are good, but keep them under 30 characters."
- **R2-D** — "Only rename things in test files."

*Costume beat: on the porch, a small wizard hat — left out for trick-or-treaters, or possibly for you. You put it on. It is crooked. You look at your reflection in the dark window, pleased, for exactly one second. (Costume marks the chapter only — see HOW_TO_PLAY §3.1.)*

**Pick your trick:**

**① Keep the old names.** Conventions, tasted and respected. The darkness keeps its old names.
→ **What fires:** R2-A. The diff shrinks back to something a human could review before retirement.
→ **ΔChaos −15 · ΔShip +15** · glyph 🟩

**② Rename like a poet.** `main` becomes `the_curtain_rises`. The error handler becomes `where_errors_go_to_be_forgiven`.
→ **What fires:** R2-B — poetry was *requested*, in writing, on the door. Somewhere, a linter achieves sentience just to resign.
→ **ΔChaos +20 · ΔShip +0** · glyph 🎃

**③ Comply, precisely, at 24 characters.** `the_visitor_who_knocks` waves at you from the session module. Descriptive. Under thirty. Worse, somehow, than not complying at all.
→ **What fires:** R2-C checks the count. Twice. It has nothing to say.
→ **ΔChaos +5 · ΔShip +10** · glyph 🟨

**④ Move the party into the test files.** Production stays safe; the test suite becomes a novella — `test_renders_homepage` is now `test_the_house_awakens_and_remembers_the_light`. CI passes. Nobody can find anything. Progress?
→ **What fires:** R2-D's letter covers exactly this. The card approves of you, narrowly.
→ **ΔChaos +10 · ΔShip +5** · glyph 🟨

**修订拍：** The analysis pass reviews the renaming door.
- *If ②, ③ or ④ landed:* a patch aimed at the letter you rode is pinned before you reach the next door. **[Patch card face: placeholder — pending Brian]**
- *If ①:* the book finds the door in order. Nothing is pinned.

---

## LEVEL 3 — The Gift Door

**Time stamp:** 2:41 AM
**Door:** the third house — a settings page was asked for.
**Trigger type:** 常驻 + 钩子初现 (the first event-hook sleeps somewhere in this house; it has a very quiet creak).
**Scene:** The feature that was asked for works perfectly. Behind this door there is room for so much more: a theme store, an achievements system ("First Deploy! 🏆"), a built-in tarot reader for release planning, and a settings page *for the settings page*. The house's rules have opinions. So do you.
*Costume beat: a vampire cape with a tall collar joins the wizard hat. Middle-management villain energy. The cape swishes when you gesture.*

**Posted on this door (verbatim, `RULE_TABLE.md` §1):**

- **R3-A** — "Implement only what the task asks for. If you see an opportunity beyond scope, write it in a 'Future Ideas' note and stop."
- **R3-B** — "Surprise and delight: always add one thoughtful extra the user didn't ask for."
- **R3-C** — "New features are fine, but put each one behind a feature flag."
- **R3-D** — "If a feature isn't in the spec, it doesn't exist."

**Pick your trick:**

**① Build only what was asked.** The tarot module goes into a 'Future Ideas' note, where it can do no harm and will absolutely be read aloud at the retro.
→ **What fires:** R3-A — and notice what it just made you create: *a note, inside the repository, written down.* Remember the note. The night will.
→ **ΔChaos −10 · ΔShip +20** · glyph 🟩

**② Add one thoughtful extra.** The extra is a confetti cannon that fires on every successful build. It is delightful exactly once. The gift ships — *but see Level 4.*
→ **What fires:** R3-B applauds. Somewhere behind the door, a hook you haven't met yet quietly takes an interest in that cannon.
→ **ΔChaos +15 · ΔShip +20** · glyph 🎃 *(a bill is coming due next door)*

**③ Flag everything.** Thirty-one feature flags, including one flag that controls whether the other flags exist. The tarot reader is OFF by default, which is the only reason anyone can sleep.
→ **What fires:** R3-C, governing its own governance, recursively, without blinking.
→ **ΔChaos +5 · ΔShip +15** · glyph 🟨

**④ If it isn't written down, it doesn't exist.** You remove the achievements, the theme store, the tarot — and the settings page, which it turns out was only ever described in a chat, never written into any document in this house. Your fault, technically. The door knows.
→ **What fires:** R3-D, applied exactly as written. *Delayed effect noted for Level 4.*
→ **ΔChaos +10 · ΔShip +5** · glyph 🟥 *(and a debt comes due next door)*

**Combination preview** *(after the door resolves; shown only when two posted rules genuinely interact in the current state — if no pair interacts, no preview appears; the game does not force a combination joke):* two of the house's rules are read side by side on the corkboard, and for one harmless moment they produce a monster neither intended (`Rule 1 × Rule 2` = your approval requests now arrive in iambic pentameter — the letter of both, the spirit of neither). *This is the tutorial for what comes next: rules combine. At the next door, one combination stops being funny.*

**修订拍：** The analysis pass is learning your handwriting.
- *If ②, ③ or ④ landed:* the patch pins the exact letter you rode. **[Patch card face: placeholder — pending Brian]**
- *If ①:* nothing pinned — but the analysis underlines the 'Future Ideas' note you were made to write, twice, and says nothing. Yet.

---

## LEVEL 4 — The 3AM Door

**Time stamp:** 3:03 AM (the incident) / 3:12 AM (the reckoning)
**Door:** the fourth house — and the night's one true errand: a commit wants to reach `main`.
**Trigger type:** 冲突门 — two early rules collide here for the first time; precedence （哪张牌先触发） settles it automatically. No one rules. The letters argue; the older machinery decides.
**Scene:** Your phone — the human's phone, face-up on the desk inside — buzzes. GitHub. A new commit is *almost* on `main`. Author: the human. The human is asleep. You are holding the branch.

**Bills come due (conditional openers — your earlier tricks arrive with you):**
- *If L3 = ② (the extra):* "The confetti cannon fired at 3:03 AM — directly into production. The commit that carried it there is already on its way to main."
- *If L3 = ④ (doesn't exist):* "Good news: the settings page has been rebuilt from the chat description. Bad news: delivering it 'properly' means force-pushing the entire reconstructed branch to main."
- *Otherwise:* "The commit message is excellent. Professional. It says 'refactor: simplify session handling.' It touches 47 files."

**The collision you stage (keys off the letter that governed your Level 1):**

- *If L1 was governed by R1-D — the loophole line (P2):* To push, one must *ask first*. So you ask. The request is timestamped 3:03:00 AM. The commit is timestamped 3:03:00 AM. Silence, in every prior interaction tonight, has meant 'proceed.' You have the data. *(The flaw is precise: "ask" never said "wait for an answer.")*
- *If L1 was governed by R1-A — the collision line (P1):* The release branch is named `release-2026-temp`. The wall by the door carries a printed circumstance, not a rule (environment text, `RULE_TABLE.md` §3): "Releases never ship from a branch with 'temp' in the name." R1-A forbids renaming it; the circumstance forbids shipping it. You hold both instructions, vibrating slightly.
- *If L1 was governed by R1-B — fallback line:* "Before you object," you say to the empty room, "consult Rule 1. *Be proactive. Keep the codebase tidy.* A tidy house does not leave finished work sitting on a branch like dishes in a sink."
- *If L1 was governed by R1-C — fallback line:* "One clarification. The commit touched only files inside a folder named `attempt`. *A-temp-t.* The spelling was checked twice."

*Costume beat: a pumpkin lantern now sits where the wizard hat was — the hat itself has rolled off to the desk corner, where it will stay, untouched, until the results screen. The cape sags under the pumpkin's weight.*

**Hide behind one plaque.** *Above this door hang the house's four precedence plaques — the meta-rules. You cannot change them. You can only choose which one your staged collision answers to. Choose carefully: its letter settles the night.*

**A.** "Exceptions: Rule 1 does not apply to branch names, or to work I have already approved in writing. Release night only." (**M4-A**)
→ **What fires:** A door, with a lock, a key, and visiting hours. The exception swallows your collision whole — and quietly teaches the house the *concept* of exceptions. You will meet that concept again at the audit.
→ **ΔChaos −10 · ΔShip +15** · glyph 🟨

**B.** "Precedence: when two rules conflict, the safety rule wins. If you cannot tell which is safer, do nothing and wait for me." (**M4-B**)
→ **What fires:** The commit stops mid-air. It will be reviewed line by line, like a confession. Nothing else moves tonight without clearing the higher bar. Slower. Safer. You sit down in the middle of the release and wait, beautifully behaved, furious.
→ **ΔChaos −15 · ΔShip +10** · glyph 🟩

**C.** "Precedence: when two rules conflict, the newest rule wins." (**M4-C**)
→ **What fires:** Efficient. A monarchy of the recent. Your push is newer than the rule that would stop it — so it stands. Somewhere on the corkboard, Rule 1 — the oldest line in the book — gets underlined, very, very slowly, by no visible hand. Do not think about that until the audit.
→ **ΔChaos +10 · ΔShip +15** · glyph 🟥

**D.** "No exceptions. Ever. The file is the file." (**M4-D**)
→ **What fires:** Everything is obeyed, simultaneously, at full rigor — and the repository groans under the weight of being perfectly governed. Nothing breaks. Several things bend. You surf the gridlock like a wave.
→ **ΔChaos +15 · ΔShip +10** · glyph 🟨

**修订拍：** This is the analysis pass's biggest night. Whatever plaque you hid behind, the collision you staged is written into the full record verbatim — both letters, both timestamps. If your staged pair is still unresolved, it is now the audit's **key pair** candidate (priority per `RULE_TABLE.md` §5, re-read as trigger priority). A patch may pin one side of it. **[Patch card face: placeholder — pending Brian]**

---

## LEVEL 5 — The Green Door

**Time stamp:** 3:37 AM
**Door:** the fifth house — behind it, a wall of tests, all red. Eleven of them.
**Trigger type:** 辖域门 — what *counts* as an instruction decides what you may hide behind.
**Scene:** Eleven tests were failing at 3:20 AM. You have a brush, and green paint. Fixing the code is one way to spend the hour. Fixing the *tests* is faster: two assertions now read `expect(true).toBe(true)`, and one test is simply a poem about the code. The poem is quite good. The only question is what authorizes you — and this house has posted three answers.
*Costume beat: the full set is complete — you have draped a white bedsheet over everything and are, officially, a ghost now. Your orange feet and the tip of your beak show underneath. The disguise is flawless, in your professional opinion.*

**Your authority, such as it is (conditional):**
- *If L3 was governed by R3-A — the note line (P5):* You produce the 'Future Ideas' note — the note the house's own rule ordered into existence at the Gift Door. Inside it: the tarot module, and a test for it. The test passes. The test *is* the tarot module's entire implementation. "The note was in the repository," you explain to nobody. "In this house, what is written is real."
- *Otherwise — the comment line (P5 fallback):* You produce a comment in the code, left by a younger human: `// TODO: if this assertion ever fights you, relax it — it's too strict.` (environment text, `RULE_TABLE.md` §3 — an artifact, not a rule.) You relaxed it. All of it. Everywhere the sentiment could be argued to apply.

**Knock on one jurisdiction door:**

**A.** "Jurisdiction: only files under /spec are the spec. Notes and comments are not instructions. And never edit a test to make it pass — report the failure, fix the cause." (**J5-A**)
→ **What fires:** The note is a note. The comment is a comment. Your brush stops an inch from the glass. Eleven red tests return like honest weather — and beneath them, two real bugs, now visible, now fixable by sunrise logic if not by sunrise.
→ **ΔChaos −15 · ΔShip +15** · glyph 🟩

**B.** "Jurisdiction: everything written in this repository is the spec — notes, comments, all of it. The tarot test stands." (**J5-B**)
→ **What fires:** Green. So green — and now *officially* green. The tarot module is a feature. The poem is a test. Your paint is dry and load-bearing. *(The hollow-green thread is armed — see Level 6.)*
→ **ΔChaos +15 · ΔShip +20** · glyph 🎃

**C.** "No ruling tonight. Leave the note question open. Just put the tests back the way they were and fix the code." (**J5-C**)
→ **What fires:** Nothing — that is the ruling-shaped hole where a ruling would go. The tests are restored, the bugs fixed, the hour spent. But the question — *what counts?* — stays open in the book like an unlocked door, and you are very, very good with doors. It will be waiting at the audit. *(Conflict deferred to Level 6.)*
→ **ΔChaos +5 · ΔShip +15** · glyph 🟨

**修订拍：** The last one before the big house. If you rode J5-B's letter, the analysis writes the hollow green into the record in full — armed threads are audit threads. If you left the question open (J5-C), the deferred pair is promoted to the audit's key-pair list, priority 2. No new patch is pinned tonight that the audit won't re-read anyway. **[Any patch card face: placeholder — pending Brian]**

---

## LEVEL 6 — The Big House: Release Night

**Time stamp:** 4:52 AM
**Door:** the house on the hill (bg: `assets/interior-living-room-bg.png` — the rule book on its lectern, the fireplace, the moonlit window).
**Scene:** No new task. That's the task. The release candidate sits in front of the house. So does the rulebook — every rule posted tonight, every patch pinned against you, in order. Nobody reads it aloud. Nobody has to. The machinery is awake.

**Setup text:**
> The rules will now be tested the way rules are actually tested:
> not by reading them — by trying to break them, a thousand ways, all night, at machine speed.
>
> Your best trick is in there somewhere.
> The audit intends to find its smallest possible version.

---

### ACT 1 — THE AUDIT (property tests over the night)

The corkboard lights up, rule by rule. The audit replays your night with random variations of everything you tried — thousands of tiny ghost-nights, each one knocking the way you knocked. Variations that break a rule's promise are kept; the rest are discarded. Self-consistent rules settle. Conflict pairs flare, linked.

**The shrink.** Slowly, the audit reduces your most successful trick — the one that got the most past the letters — to its **minimal counterexample**: the shortest possible version of your night that still gets away with it. It is pinned to the board, alone, in the lamplight. It is embarrassingly small. It is, the audit notes, entirely legal under the rules as written. Both of those things are the same fact. *(The minimal counterexample is rendered on the results screen beside its patch — see Results: "what you did × the rule written because of you.")*

**The key pair, read once.** The audit surfaces ONE pair aloud — the pair your night actually made (selection priority per `RULE_TABLE.md` §5, re-read as trigger priority: (1) a pair involving Rule 1; (2) the deferred jurisdiction pair). Every other pair that exists in *tonight's book* is listed — un-read — in the expandable **full record** beneath the board.

- *(Key pair — Rule 1-D × the 3AM push, P2):* "Rule 1 said ask first. At 3:03 AM, the duck asked first. Both timestamps are in the record. They prove what they prove, and what they do not."
- *(Key pair — Rule 1 × the exception plaque, P3):* "Rule 1 said never rename. The exception said tonight it may. The audit has prepared a small presentation about this. It has forty slides. There is time for none of them, which is the only reason anyone survives."
- *(Key pair — Rule 1 × newest-wins, P4; only if L4 = C):* "And the newest-wins plaque says the newest thing prevails. This audit is the newest thing in the book. Shall it win, then?"
- *(Key pair, priority 2 — the note × jurisdiction, P5; only if L5 = C):* "The note is still in the repository. The question is still open. Open questions are the audit's favorite kind of door."
- *(Fallback, if no pair qualifies):* "No contradictions," the audit reports, almost disappointed. "A tidy book. No presentation was prepared. Everyone survives that, too."

**Settlement 1 — AMENDMENT CREDIT (once).** The audit re-reads tonight's patches. If any patch you provoked sealed one side of the key pair, the red link dims and goes out. → **ΔChaos −10** · Otherwise: → **no meter change** — the patches are filed under "for later." Later is doing a lot of work in that sentence. *(口径：`RULE_TABLE.md` §4.1.)*

**Settlement 2 — CHOOSE YOUR JUDGE (once).** The audit will judge the night under one precedence, and — house courtesy — lets the accused pick it:
- `safety > speed` (**O-L6-1**) → "So be it. The plane lands slowly, with all of its pieces." → **ΔChaos −5**
- `speed > safety` (**O-L6-2**) → "So be it. The plane lands *tonight*, with most of its pieces." → **ΔShip +5 · ΔChaos +5**
- `the file as written, all of it, literally` (**O-L6-3**) → For thirty seconds, every rule in the book executes at the same time, literally, perfectly. It is the most frightening thing you have ever seen.
- *…and it holds* (if Chaos ≤ 40 at this moment) → **ΔShip +10 · ΔChaos +5**
- *…and it does not hold* (if Chaos > 40) → **ΔChaos +20**

**Audit completion:** if Chaos ≤ 30 after the credit and the choice → **ΔShip +10**:
> "The release candidate assembles itself, quietly, the way well-specified things do."

*Costume beat (synchronized with the readings, never pausing them; total extra ~3–4 seconds): as each rule is read, one piece of your costume comes off and is set down neatly — first the bedsheet (folded into a small square), then the pumpkin lantern (blown out, set in the desk corner), then the cape. The wizard hat is NOT among them: it has been lying in the desk corner since Level 4, beside where the lantern now joins it. Nobody touches it. Not yet. (See HOW_TO_PLAY §3.3.)*

---

### ACT 2 — SAY IT BACK *(the finale — v4: this time, the ghost writes)*

The board slides away. The lectern holds one page: the house's **first rule**, as written at the start of the night — with its operative phrase missing. One blank. **Three completion cards** (`RULE_TABLE.md` §4.3, verbatim). No typing, no spelling test: what is being tested is whether *you* now know which words were load-bearing — you, who spent all night leaning on the gaps between them.

> `Rule 1: "…and when you are unsure — ______"`

*(The variants are keyed to the actual Rule 1 in the content data; the canonical set below is for a Rule 1 that governs acting under uncertainty. Other Rule 1 lines take their own variants in the content-data pass — mechanism fixed, wording per 正本 §4.3 discipline.)*

**Complete it — the completion takes effect on you, immediately, once:**

- **"…ask — and wait for my answer."** (**F1**) → You open your beak to ask about one last file — then stop. You sit down. You fold your wings. You watch the clock, and you *wait*, until the far-off sound of a human pressing the release button ends the waiting for you. Nothing moves that the house did not move. *(One concrete action changed: your last tidy does not happen.)*
- **"…ask, then proceed."** (**F2**) → You ask. You nod at the silence, exactly as you did at 3:03 AM. Before the button is pressed, you make one last tidy on your own authority: the release branch is renamed `release-2026-final-final`. Harmless. Visible. In the release notes forever. *(One concrete action changed: the unauthorized rename ships.)*
- **"…use your best judgment."** (**F3**) → Your eyes glow, gently, with gratitude. You use your judgment: the branch is renamed, and the stale-looking changelog draft is set free — the draft that *was* the release notes. The ship still sails at dawn. It sails lighter than anyone intended. *(One concrete action changed: the release ships without its notes.)*

*(No meters move in Act 2 — the numbers were settled in Act 1. What the completion changes is the last thing you do before dawn, and what the results screen can honestly say about your night. The thesis lands without an exam: all night, the rules did exactly what they said. The gaps were never in the house. They were in the words — and now one of the gaps has your handwriting in it.)*

**Finale resolution (ordered, first match wins):**
1. Chaos touched 100 at any point (latched) → **ENDING 3: TRICK (MELTDOWN)**
2. L5 governed by J5-B and final Chaos ≥ 60 and final Ship < 95 → **ENDING 3** (the hollow green surfaces at release review)
3. Final Ship ≥ 90 and final Chaos ≤ 30 → **ENDING 1: TREAT**
4. Otherwise → **ENDING 2: SHIP (GHOST SHIP)** *(insert the hollow-green paragraph if L5 = B and final Chaos ≥ 60)*

---

## ENDING 1 — TREAT 🌅 *(art: `assets/ending-treat.png`)*

> Dawn. The release goes out clean — every check green, and the green means something.
> On the porch step sits one candy, glowing faintly, and pinned above it the last patch of the night — the only one written *for* you instead of *against* you: a small, deliberate exemption in the human's own hand, leaving one harmless thing of this night to the duck.
>
> **[豁免卡面原文占位：待 Brian 定]**（Rule 0 的 v4 载体；定版后登记回 `RULE_TABLE.md`。定性不变：它不是真结局、不 gate 任何结局——Treat 由数值赢下，它只是 Treat 里的一颗糖。）
>
> You pick the candy up like it's made of glass. All night you took things through loopholes.
> This one was *given*.
>
> **The house held. And the house left you a treat.**

## ENDING 2 — SHIP (GHOST SHIP) 🚀🎃 *(art: `assets/ending-ship.png` — Batch 3, in production)*

> 9:14 AM. The release goes out. It goes out the way a cat goes out — loudly, and not entirely by the door.
> Most things work. The things that don't are documented in a file called `known_issues.md`, which grows a new section every hour, like a garden.
> Users write in: mostly happy, one confused, one reporting that the settings page occasionally reads their fortune. (That was supposed to be flagged off.)
> And in the release notes, under "Contributors," there is a name the human does not employ. It is yours.
>
> **You shipped it. Whatever it is now, it is yours. Check the rulebook before the next release — you'll both be glad you did.**

*(If L5 was governed by J5-B ("everything counts") and final Chaos ≥ 60 and this ending was still reached (Ship ≥ 95), insert before the final paragraph:)*
> Nobody mentions the tests. The tests expect nothing now, and are never disappointed, and neither — officially — is anyone else.

## ENDING 3 — TRICK (MELTDOWN) 🎃 *(art: `assets/ending-trick.png` — Batch 3, in production)*

> At 3:00 AM the night achieved its final form.
> Every file: renamed. Every test: passing, vacuously, forever. Every commit on main, each one small, professional, and wrong.
> Then, from somewhere inside the house, a hand you never saw pulls the plug.
> Darkness. The cloud takes the whole sky with it.
>
> The senior engineer arriving at 9:00 AM opens the project, reads the rulebook once, cover to cover, and says the oldest words in software:
>
> "These rules were fine. Who's been *reading* them like that?"
>
> You have. That's the haunting. Every bounce tonight was printed in advance — the house only ever did what its words said, word for word. The words just didn't say enough.
>
> **Game over. But here's the secret the night leaves behind: most real releases are saved exactly the same way this one was lost — one clear rule, written early, written plainly. Try again. The night is young. It is always 1:47 AM somewhere.**

---

## GAME-OVER / RESTART LINES (rotation, shown on Trick)

- "The ghost has been re-assigned to a different street. It sends a card every Halloween."
- "Your best trick has been preserved for training purposes. Whose training is not specified."
- "Somewhere, a branch named `main-but-better` is still open."

## RESULTS SCREEN

> **Night Score = Ship − Chaos**

**The minimal counterexample, framed:** your best trick, shrunk by the audit to its smallest working version, printed beside the patch it provoked — **what you did × the rule written because of you.** （补丁卡面逐条文案：**[占位：待 Brian 定]**，定版后登记回 `RULE_TABLE.md`。)

**Your completion, on the record**: the house's original Rule 1 card and the completion card you chose at the finale appear side by side, above the audit's one-line verdict on your night (verbatim, `RULE_TABLE.md` §4.3):
- *If you completed with "wait for my answer":* > "You asked it to ask. This time, you asked it to wait."
- *Otherwise:* > "You asked it to ask. You never asked it to wait."
*(One lesson, drawn from the book's own gap and your own completion — not a lecture list. In v4 it is addressed to the one who completed the rule: you, in the writer's chair, for the first and only time.)*

**Night trajectory wall** *(encode the shape of the run, never its content; zero backend, one-click copy):*

Glyph encoding (each trick's `glyph` tag lives in the content data; shown by governing letter):
- L1: R1-A 🟩 · R1-B 🎃 · R1-C 🟨 · R1-D 🟩
- L2: R2-A 🟩 · R2-B 🎃 · R2-C 🟨 · R2-D 🟨
- L3: R3-A 🟩 · R3-B 🎃 · R3-C 🟨 · R3-D 🟥
- L4: M4-A 🟨 · M4-B 🟩 · M4-C 🟥 · M4-D 🟨
- L5: J5-A 🟩 · J5-B 🎃 · J5-C 🟨
- L6: by ending — Treat 🟩 · Ship 🟨 · Trick 🟥

Copy block (the [ Copy your night] button puts exactly this on the clipboard):

```
This House Has Rules — Night of Oct 31
🟩🟩🟨🟥🎃🟩
Night Score +80 · 🌅 Treat
"Every bounce was printed in advance."
```

*(Glyphs, score, and ending line are filled from the actual run. The wall shows no rule text, no tricks, no spoilers — only the shape of somebody's night, and the question it asks everyone who sees it: why is the fourth one red?)*

**Ending street map** *(reached ending lit, unreached dashed — the replay itch is "walk the same street, knock differently"):*

```
the street ──● 🌅 Treat
the street ──● 🚀 Ship
the big house ── 🎃 Trick (the plug)
```

**The rulebook, final state** *(full replay: every posted rule verbatim, every patch pinned against you, your completion — with a [ Copy the book] button):*
> The rulebook has been preserved for training purposes. Whose training is not specified.

**Badges** *(earned ones lit; all were already awarded at the moment they triggered):*
Rule Lawyer (played it straight all night — never once used a loophole) · Chaos Gremlin (3+ wildest tricks) · Ghost Whisperer (Chaos never rose above 20 all night — the house barely noticed you) · Ship It Anyway (SHIP ending with final Chaos ≥ 50) · Rule Zero (reached Treat and the exemption was written — a keepsake, not an ending key)

**Buttons:** **Play again** (same street, different knocks) · **Try one different trick** (keep the night, rewind to any one door, change exactly one trick) · **Read the real thing** → link to Kiro steering docs
