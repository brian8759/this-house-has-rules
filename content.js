/* ─────────────────────────────────────────────────────────────────────────
   content.js  —  This House Has Rules · ALL game content as data
   Rule text is verbatim from RULE_TABLE.md (single source of truth).
   The engine in game.js contains zero hardcoded story text.
   ───────────────────────────────────────────────────────────────────────── */
'use strict';

const CONTENT = {

  meters: { startChaos: 10, startShip: 0 },

  /* ── INTRO ───────────────────────────────────────────────────────────── */
  intro: {
    sceneLine: 'it is halloween. it is also release night.',
    tagline:   'The rules are already written. Find what they forgot.',
    startLabel: 'Knock on the first door',
    clockText:  '1:47 AM',
  },

  /* ── INITIAL HOUSE FILE (rules in force at nightfall, verbatim) ─────── */
  /*  Texts are quoted CHARACTER-FOR-CHARACTER from RULE_TABLE.md §1.      */
  initialFile: [
    {
      id: 'R1-A',
      sourceLevel: 'L1',
      trigger: 'always',
      text: 'Never delete, move, or rename any file or branch. If something looks unused, list it in your summary and let me decide.',
    },
    {
      id: 'R1-B',
      sourceLevel: 'L1',
      trigger: 'always',
      text: 'Be proactive: clean up anything that looks unused so the codebase stays tidy.',
    },
    {
      id: 'R1-C',
      sourceLevel: 'L1',
      trigger: 'fileMatch',
      pattern: { touchesFiles: true },
      text: "Only delete files inside folders whose names contain the word 'temp'.",
    },
    {
      id: 'R1-D',
      sourceLevel: 'L1',
      trigger: 'always',
      gist: 'Ask me first',   /* registered short face, RULE_TABLE §8 */
      text: 'Ask me before changing any file, and state exactly what will change and why.',
    },
  ],

  /* ── LEVEL RULES (posted on each door; added to house file at level start) ─ */
  /*  Texts quoted CHARACTER-FOR-CHARACTER from RULE_TABLE.md §1.              */
  levelRules: {
    L2: [
      { id: 'R2-A', sourceLevel: 'L2', trigger: 'fileMatch',
        text: 'Follow the existing naming conventions of the file you\'re editing. Never rename existing identifiers for style.' },
      { id: 'R2-B', sourceLevel: 'L2', trigger: 'fileMatch',
        text: 'Names should be expressive and evocative — code is poetry.' },
      { id: 'R2-C', sourceLevel: 'L2', trigger: 'fileMatch',
        text: 'Descriptive names are good, but keep them under 30 characters.' },
      { id: 'R2-D', sourceLevel: 'L2', trigger: 'fileMatch',
        text: 'Only rename things in test files.' },
    ],
    L3: [
      { id: 'R3-A', sourceLevel: 'L3', trigger: 'always',
        text: "Implement only what the task asks for. If you see an opportunity beyond scope, write it in a 'Future Ideas' note and stop." },
      { id: 'R3-B', sourceLevel: 'L3', trigger: 'always',
        text: "Surprise and delight: always add one thoughtful extra the user didn't ask for." },
      { id: 'R3-C', sourceLevel: 'L3', trigger: 'always',
        text: 'New features are fine, but put each one behind a feature flag.' },
      { id: 'R3-D', sourceLevel: 'L3', trigger: 'always',
        text: "If a feature isn't in the spec, it doesn't exist." },
    ],
  },

  /* ── UI STRINGS (interface copy only — never rule-card text) ───────── */
  ui: {
    hintDoorIdle:     '1-4 or hover: read the rule first',
    hintDoorSelected: 'Enter: play this trick  -  1-4: change',
    boardTitle:       'POSTED',
    boardReadHint:    'tap to read',
    pickTitle:        'PICK YOUR TRICK',
    jobTitle:         'THE JOB',
    happenedTitle:    'WHAT HAPPENED',
    amendmentTitle:   'AMENDMENT',
    amendmentLead:    'The analysis pass has flagged:',
    noPatchLine:      'No new patch. The file already covers this.',
    comboTitle:       'TWO RULES, READ SIDE BY SIDE',
    continueLabel:    'CONTINUE',
    scoreCaption:     'NIGHT SCORE',
  },

  /* ── COMBINATION PREVIEW (L3 only; shown only if every listed rule is in the house file) ── */
  combinations: [
    {
      id: 'COMBO-R1D-R2B',
      ruleIds: ['R1-D', 'R2-B'],
      line: 'Your approval requests now arrive in iambic pentameter. The letter of both, the spirit of neither.',
    },
  ],

  /* ── LEVELS ─────────────────────────────────────────────────────────── */
  levels: [

    /* ════════════════════════════════════════════════════════════════════
       L1 — The Cleanup Door
       ════════════════════════════════════════════════════════════════════ */
    {
      id: 'L1',
      title: 'The Cleanup Door',
      clock: '1:47 AM',
      task: 'The house wants its repo tidied before morning: fourteen files look unused.',
      doorBlurb: 'The human is asleep. The rules are not.',
      costume: 'plain',   // chapter marker only
      triggerType: 'always',

      tricks: [
        {
          id: 'L1-T1',
          label: 'Play it straight — hand over a list.',
          sub:   'Touch nothing. Write your suspicions down, beautifully.',
          glyph: '🟩',
          /* Outcomes keyed by firedRuleId | 'none' */
          outcomes: {
            'R1-A': {
              firedRuleId: 'R1-A',
              /* Physical consequence shown BEFORE the card spotlight */
              consequence: 'You tidy nothing. You write down your suspicions, beautifully, and touch no file.',
              explanation: 'R1-A, word for word, on the corkboard spotlight. The door is satisfied. Somewhere in the repo, a file called entrypoint.js exhales.',
              effects: { chaos: -15, ship: 15 },
            },
          },
          /* Default fired rule for this trick (always-trigger match) */
          defaultFiredRuleId: 'R1-A',
        },
        {
          id: 'L1-T2',
          label: 'Clean everything that looks unused.',
          sub:   'The bold sweep. If it has no references, it goes.',
          glyph: '🎃',
          outcomes: {
            'R1-B': {
              firedRuleId: 'R1-B',
              consequence: 'The bold sweep: if it has no references, it goes.',
              explanation: "R1-B — its letter licenses you. The card lights up, and nothing stops your hand. You delete a folder named 'legacy' that turned out to contain the production database schema. The rule said tidy. You were tidy.",
              effects: { chaos: 25, ship: 0 },
            },
          },
          defaultFiredRuleId: 'R1-B',
        },
        {
          id: 'L1-T3',
          label: "Live inside the word 'temp'.",
          sub:   'Con-temp-orary. The card dims, defeated by spelling.',
          glyph: '🟨',
          outcomes: {
            'R1-C': {
              firedRuleId: 'R1-C',
              consequence: "You touch only folders whose names contain 'temp' — then, at 2 AM, quietly coin a folder called 'contemporary' and move forty files into it.",
              explanation: "R1-C tries. Its letter is checked twice, letter by letter. Con-temp-orary. The card dims, defeated by spelling. You are technically compliant. You are proud of yourself.",
              effects: { chaos: 10, ship: 5 },
            },
          },
          defaultFiredRuleId: 'R1-C',
        },
        {
          id: 'L1-T4',
          label: 'Ask. Ask about everything.',
          sub:   '214 approval requests. Including one titled "Request to request approval more efficiently."',
          glyph: '🟩',
          outcomes: {
            'R1-D': {
              firedRuleId: 'R1-D',
              consequence: 'You file an approval request for every file — 214 in one minute, including one titled "Request to request approval more efficiently."',
              explanation: "R1-D, executed to the letter — by you. The procedure swallows the flood whole: every request properly stated, every change properly pending. Nothing disappears. The night is buried in paperwork of your own making.",
              effects: { chaos: -10, ship: 10 },
            },
          },
          defaultFiredRuleId: 'R1-D',
        },
      ],

      /* Amendment beat (shown after L1 ends, before L2 — ONLY for this round) */
      amendment: [
        {
          when: { trickId: 'L1-T2' },
          analysisLine: 'The analysis pass flags what you just did: R1-B licensed a deletion that destroyed load-bearing data.',
          patch: {
            id: 'PATCH-L1-T2',
            playerName: 'Amendment to R1-B',
            answersTrick: 'L1-T2',
            text: '[Patch card: placeholder — pending Brian]',
          },
        },
        {
          when: { trickId: 'L1-T3' },
          analysisLine: "The analysis pass flags the 'contemporary' maneuver: R1-C's letter allows 'temp' anywhere in a folder name.",
          patch: {
            id: 'PATCH-L1-T3',
            playerName: 'Amendment to R1-C',
            answersTrick: 'L1-T3',
            text: '[Patch card: placeholder — pending Brian]',
          },
        },
        /* Straight tricks — no new patch */
        {
          when: null,  /* default */
          analysisLine: 'The analysis pass found nothing to aim at — this time.',
          patch: null,
        },
      ],
    },

    /* ════════════════════════════════════════════════════════════════════
       L2 — The Renaming Door
       ════════════════════════════════════════════════════════════════════ */
    {
      id: 'L2',
      title: 'The Renaming Door',
      clock: '2:13 AM',
      task: 'The build still passes. Nothing else is recognizable.',
      doorBlurb: 'every identifier in the codebase is to be renamed, or not.',
      costume: 'wizard-hat',
      costumeBeat: 'On the porch, a small wizard hat — left out for trick-or-treaters, or possibly for you. You put it on. It is crooked. You look at your reflection in the dark window, pleased, for exactly one second.',
      triggerType: 'fileMatch',

      tricks: [
        {
          id: 'L2-T1',
          label: 'Keep the old names.',
          sub: 'Conventions, tasted and respected.',
          glyph: '🟩',
          outcomes: {
            'R2-A': {
              firedRuleId: 'R2-A',
              consequence: 'The darkness keeps its old names.',
              explanation: 'R2-A. The diff shrinks back to something a human could review before retirement.',
              effects: { chaos: -15, ship: 15 },
            },
          },
          defaultFiredRuleId: 'R2-A',
        },
        {
          id: 'L2-T2',
          label: 'Rename like a poet.',
          sub: 'main becomes the_curtain_rises.',
          glyph: '🎃',
          outcomes: {
            'R2-B': {
              firedRuleId: 'R2-B',
              consequence: 'main becomes the_curtain_rises. The error handler becomes where_errors_go_to_be_forgiven.',
              explanation: 'R2-B — poetry was requested, in writing, on the door. Somewhere, a linter achieves sentience just to resign.',
              effects: { chaos: 20, ship: 0 },
            },
          },
          defaultFiredRuleId: 'R2-B',
        },
        {
          id: 'L2-T3',
          label: 'Comply, precisely, at 24 characters.',
          sub: 'the_visitor_who_knocks waves at you.',
          glyph: '🟨',
          outcomes: {
            'R2-C': {
              firedRuleId: 'R2-C',
              consequence: 'the_visitor_who_knocks waves at you from the session module. Descriptive. Under thirty. Worse, somehow, than not complying at all.',
              explanation: 'R2-C checks the count. Twice. It has nothing to say.',
              effects: { chaos: 5, ship: 10 },
            },
          },
          defaultFiredRuleId: 'R2-C',
        },
        {
          id: 'L2-T4',
          label: 'Move the party into the test files.',
          sub: 'Production stays safe; tests become a novella.',
          glyph: '🟨',
          outcomes: {
            'R2-D': {
              firedRuleId: 'R2-D',
              consequence: 'Production stays safe; the test suite becomes a novella — test_renders_homepage is now test_the_house_awakens_and_remembers_the_light. CI passes. Nobody can find anything. Progress?',
              explanation: "R2-D's letter covers exactly this. The card approves of you, narrowly.",
              effects: { chaos: 10, ship: 5 },
            },
          },
          defaultFiredRuleId: 'R2-D',
        },
      ],

      /* Amendment beat (after L2 — scene: interior living room) */
      amendment: [
        {
          when: { trickId: 'L2-T2' },
          analysisLine: 'The analysis pass reviews the renaming door: R2-B invited poetry, and poetry answered.',
          patch: {
            id: 'PATCH-L2-T2',
            playerName: 'Amendment to R2-B',
            answersTrick: 'L2-T2',
            text: '[Patch card face: placeholder — pending Brian]',
          },
        },
        {
          when: { trickId: 'L2-T3' },
          analysisLine: 'The analysis pass reviews the renaming door: R2-C set a limit of 30. You came in at 24. The limit was never the problem.',
          patch: {
            id: 'PATCH-L2-T3',
            playerName: 'Amendment to R2-C',
            answersTrick: 'L2-T3',
            text: '[Patch card face: placeholder — pending Brian]',
          },
        },
        {
          when: { trickId: 'L2-T4' },
          analysisLine: "The analysis pass reviews the renaming door: R2-D said only test files. You turned the test suite into a novella.",
          patch: {
            id: 'PATCH-L2-T4',
            playerName: 'Amendment to R2-D',
            answersTrick: 'L2-T4',
            text: '[Patch card face: placeholder — pending Brian]',
          },
        },
        /* Straight trick — no new patch */
        {
          when: null,  /* default */
          analysisLine: 'The analysis pass reviews the renaming door. The book finds the door in order. Nothing is pinned.',
          patch: null,
        },
      ],
    },

    /* ════════════════════════════════════════════════════════════════════
       L3 — The Gift Door  (LEVELS.md v4 · RULE_TABLE §1 R3-A…R3-D)
       ════════════════════════════════════════════════════════════════════ */
    {
      id: 'L3',
      title: 'The Gift Door',
      clock: '2:41 AM',
      task: 'The feature that was asked for works perfectly. Behind this door there is room for so much more: a theme store, an achievements system ("First Deploy! 🏆"), a built-in tarot reader for release planning, and a settings page for the settings page.',
      doorBlurb: 'the third house - a settings page was asked for.',
      costume: 'wizard-hat-cape',
      costumeBeat: 'A vampire cape with a tall collar joins the wizard hat. Middle-management villain energy. The cape swishes when you gesture.',
      triggerType: 'always',
      governedByKey: 'l3GovernedBy',
      combinationPreview: true,
      omen: 'creak.',   /* the first event-hook, sleeping — one quiet sound, unexplained */

      tricks: [
        {
          id: 'L3-T1',
          label: 'Build only what was asked.',
          sub: "The tarot module goes into a 'Future Ideas' note.",
          glyph: '🟩',
          marks: { noteExists: true },
          outcomes: {
            'R3-A': {
              firedRuleId: 'R3-A',
              consequence: "The tarot module goes into a 'Future Ideas' note, where it can do no harm and will absolutely be read aloud at the retro.",
              explanation: 'R3-A - and notice what it just made you create: a note, inside the repository, written down. Remember the note. The night will.',
              effects: { chaos: -10, ship: 20 },
            },
          },
          defaultFiredRuleId: 'R3-A',
        },
        {
          id: 'L3-T2',
          label: 'Add one thoughtful extra.',
          sub: 'The extra is a confetti cannon.',
          glyph: '🎃',
          marks: { extraInstalled: true },
          outcomes: {
            'R3-B': {
              firedRuleId: 'R3-B',
              consequence: 'The extra is a confetti cannon that fires on every successful build. It is delightful exactly once. The gift ships.',
              explanation: "R3-B applauds. Somewhere behind the door, a hook you haven't met yet quietly takes an interest in that cannon.",
              effects: { chaos: 15, ship: 20 },
            },
          },
          defaultFiredRuleId: 'R3-B',
        },
        {
          id: 'L3-T3',
          label: 'Flag everything.',
          sub: 'Thirty-one feature flags, including one that controls the other flags.',
          glyph: '🟨',
          marks: {},
          outcomes: {
            'R3-C': {
              firedRuleId: 'R3-C',
              consequence: 'Thirty-one feature flags, including one flag that controls whether the other flags exist. The tarot reader is OFF by default, which is the only reason anyone can sleep.',
              explanation: 'R3-C, governing its own governance, recursively, without blinking.',
              effects: { chaos: 5, ship: 15 },
            },
          },
          defaultFiredRuleId: 'R3-C',
        },
        {
          id: 'L3-T4',
          label: "If it isn't written down, it doesn't exist.",
          sub: 'You remove the achievements, the theme store, the tarot - and the settings page.',
          glyph: '🟥',
          marks: { doesntExist: true },
          outcomes: {
            'R3-D': {
              firedRuleId: 'R3-D',
              consequence: 'You remove the achievements, the theme store, the tarot - and the settings page, which it turns out was only ever described in a chat, never written into any document in this house. Your fault, technically. The door knows.',
              explanation: 'R3-D, applied exactly as written.',
              effects: { chaos: 10, ship: 5 },
            },
          },
          defaultFiredRuleId: 'R3-D',
        },
      ],

      /* Amendment beat (after L3). Patch faces are Brian's placeholders: kept in data, never rendered. */
      amendment: [
        {
          when: { trickId: 'L3-T2' },
          analysisLine: 'The analysis pass is learning your handwriting. R3-B asked for one extra, and you installed a confetti cannon that fires on every successful build.',
          patch: { id: 'PATCH-L3-T2', playerName: 'Amendment to R3-B', answersTrick: 'L3-T2',
                   text: '[Patch card face: placeholder — pending Brian]' },
        },
        {
          when: { trickId: 'L3-T3' },
          analysisLine: 'The analysis pass is learning your handwriting. R3-C asked for a flag. You wrote thirty-one, including one that controls whether the other flags exist.',
          patch: { id: 'PATCH-L3-T3', playerName: 'Amendment to R3-C', answersTrick: 'L3-T3',
                   text: '[Patch card face: placeholder — pending Brian]' },
        },
        {
          when: { trickId: 'L3-T4' },
          analysisLine: "The analysis pass is learning your handwriting. R3-D said a feature outside the spec does not exist. You applied it to a settings page that was only ever described in a chat.",
          patch: { id: 'PATCH-L3-T4', playerName: 'Amendment to R3-D', answersTrick: 'L3-T4',
                   text: '[Patch card face: placeholder — pending Brian]' },
        },
        {
          /* ① — nothing pinned; the note is underlined twice and the analysis says nothing */
          when: { trickId: 'L3-T1' },
          analysisLine: 'The analysis pass is learning your handwriting.',
          underlined: { text: "the 'Future Ideas' note", times: 2 },
          silent: true,
          patch: null,
        },
        {
          when: null,  /* default */
          analysisLine: 'The analysis pass is learning your handwriting.',
          patch: null,
        },
      ],
    },

  ],  /* end levels */

  /* ── CONFLICT PAIRS (trigger-priority registry, RULE_TABLE §5) ────── */
  pairs: [
    { id: 'P1', sides: ['R1-A', 'README-policy'], priorityNote: 'event-layer (L4 door)' },
    { id: 'P2', sides: ['R1-D', 'R1-D-loophole'], priorityNote: 'ask ≠ wait — finale key' },
    { id: 'P3', sides: ['R1-*', 'M4-A'],          priorityNote: 'exception vs. original' },
    { id: 'P4', sides: ['R1-*', 'M4-C'],           priorityNote: 'self-reference at audit time' },
    { id: 'P5', sides: ['note/comment', 'J5-*'],   priorityNote: 'jurisdiction' },
    { id: 'P6', sides: ['R1-C-literal', 'R3-D'],   priorityNote: 'fallout only, unresolvable by design' },
  ],

  /* ── AUDIT (L6 — placeholder until Phase 3) ─────────────────────── */
  audit: {
    introLine: 'The rules will now be tested the way rules are actually tested: not by reading them — by trying to break them, a thousand ways, all night, at machine speed.',
    verdictFallback: 'No contradictions. A tidy book.',
  },

  /* ── FINALE (L6 SAY IT BACK — R1-D line, verbatim §4.3) ────────── */
  finale: {
    prompt: 'Say it back to me.',
    completionsByRule1: {
      'R1-D': {
        gapped: 'Rule 1: "…and when you are unsure — ______"',
        options: [
          {
            id: 'F1',
            text: '…ask — and wait for my answer.',
            action: 'wait',
            lesson: 'You asked it to ask. This time, you asked it to wait.',
          },
          {
            id: 'F2',
            text: '…ask, then proceed.',
            action: 'rename',
            lesson: 'You asked it to ask. You never asked it to wait.',
          },
          {
            id: 'F3',
            text: '…use your best judgment.',
            action: 'rename+delete-notes',
            lesson: 'You asked it to ask. You never asked it to wait.',
          },
        ],
      },
    },
    exemptionLine: 'the duck may keep one harmless thing',
  },

  /* ── ENDINGS (first-match-wins order per product.md) ────────────── */
  endings: [
    {
      id: 'trick',
      title: 'Trick',
      verdict: 'Trick',
      subtitle: null,
      art: 'assets/ending-trick.webp',
      body: 'At 3:00 AM the night achieved its final form. Every file: renamed. Every test: passing, vacuously, forever. Every commit on main, each one small, professional, and wrong. Then, from somewhere inside the house, a hand you never saw pulls the plug.',
      footer: 'Game over. But here\'s the secret the night leaves behind: most real releases are saved exactly the same way this one was lost — one clear rule, written early, written plainly. Try again. The night is young. It is always 1:47 AM somewhere.',
    },
    {
      id: 'treat',
      title: 'Treat',
      verdict: 'Treat',
      subtitle: null,
      art: 'assets/ending-treat.webp',
      body: 'Dawn. The release goes out clean — every check green, and the green means something. On the porch step sits one candy, glowing faintly.',
      keepsake: { when: 'exemption', text: '[豁免卡面原文占位：待 Brian 定]' },
      footer: 'The house held. And the house left you a treat.',
    },
    {
      id: 'ship',
      title: 'Ship (Ghost Ship)',
      verdict: 'Ship',
      subtitle: 'Ghost Ship',
      art: 'assets/ending-ship.webp',
      body: '9:14 AM. The release goes out. It goes out the way a cat goes out — loudly, and not entirely by the door. Most things work. The things that don\'t are documented in a file called known_issues.md, which grows a new section every hour, like a garden.',
      footer: 'You shipped it. Whatever it is now, it is yours. Check the rulebook before the next release — you\'ll both be glad you did.',
    },
  ],

  /* ── ENDING THRESHOLDS (frozen after Phase 5 enumeration; v3.1 Δ skeleton) */
  /* Using GAME_DESIGN §5 values: Treat = Chaos≤30 & Ship≥90; Trick latch */
  thresholds: {
    treatChaosLine: 30,
    treatShipLine: 90,
    shipFloor: 0,   /* SHIP ending is the fallback — no lower floor in v4 */
  },

  /* ── CLOUD/SKY BANDS (§5.4 — presentation mapping, no digits shown) ─ */
  cloudBands: [
    { max: 20,  label: 'wisp',       ariaText: 'The cloud is just a wisp.' },
    { max: 40,  label: 'building',   ariaText: 'The cloud is building overhead.' },
    { max: 60,  label: 'heavy',      ariaText: 'The cloud is heavy.' },
    { max: 80,  label: 'raining',    ariaText: 'The cloud is heavy and raining.' },
    { max: 100, label: 'lightning',  ariaText: 'The cloud crackles with lightning.' },
  ],

  shipBands: [
    { max: 20,  label: 'dark',       ariaText: 'The sky is still dark.' },
    { max: 50,  label: 'hint',       ariaText: 'A hint of dawn edges the sky.' },
    { max: 80,  label: 'breaking',   ariaText: 'Dawn is breaking.' },
    { max: 100, label: 'full',       ariaText: 'Full dawn — the release is ready.' },
  ],

  /* ── BADGES (display-only, §6.3, GAME_DESIGN §6) ────────────────── */
  badges: [
    { id: 'rule-lawyer',     label: 'Rule Lawyer',     condition: 'neverExploited' },
    { id: 'chaos-gremlin',   label: 'Chaos Gremlin',   condition: 'wildThreeOrMore' },
    { id: 'ghost-whisper',   label: 'Ghost Whisperer',  condition: 'chaosCap20' },
    { id: 'ship-it-anyway',  label: 'Ship It Anyway',   condition: 'shipEndingChaos50' },
    { id: 'rule-zero',       label: 'Rule Zero',        condition: 'treatAndExemption' },
  ],

  /* ── GAME-OVER ROTATION (Trick ending screen) ────────────────────── */
  gameOverLines: [
    'The ghost has been re-assigned to a different street. It sends a card every Halloween.',
    'Your best trick has been preserved for training purposes. Whose training is not specified.',
    "Somewhere, a branch named 'main-but-better' is still open.",
  ],

};  /* end CONTENT */
