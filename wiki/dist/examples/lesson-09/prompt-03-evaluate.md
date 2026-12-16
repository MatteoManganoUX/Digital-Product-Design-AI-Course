---
title: "Example prompt — Evaluate, correct, record"
activity: example-prompt
source: "Course material — Lesson 09 · Implementation"
author: "Edoardo Torda — example material"
channel: course
method: prompt example
tags: [prompt, implementation, evaluation, correction, changelog]
confidence: high
grade: tertiary
status: complete
related: [prompt-01-tokens.md, prompt-02-components.md, ../lesson-07/prompt-03-evaluation.md]
---

# Example prompt — Evaluate, correct, record

The last two steps of the hands-on: the first iteration is close, not exact. You compare it with DESIGN.md, name every gap precisely, decide which ones to fix by hand and which by prompt — and write down what changed. The model helps you find gaps; you decide which ones are real.

## Prompt A — evaluate

```text
Context: AGENTS.md, DESIGN.md, styles/tokens.css, the styled
components and the departures screen.

TASK — evaluate the implementation against DESIGN.md. Do not
change any file.

Check three levels:
1. The rule — for each styled component, does it follow the
   DESIGN.md sections that apply to it?
2. The system — do the components match each other? Look for
   raw hex codes or px values outside tokens.css, values between
   the steps of the spacing or type scale, different radii,
   different durations.
3. The states — for every state in the mock data (normal,
   delayed, cancelled, empty, no data), does the style still
   follow DESIGN.md?

For every gap, one row:
where (file, component, state) | what it is now (property and
value) | what DESIGN.md says (value or token) | section.

RULES:
- Only gaps you can point to in the code and in DESIGN.md.
  No "could look more modern", no suggestions from your taste.
- If DESIGN.md is unclear or silent on something, list it
  separately as "rule missing or unclear" — don't decide it.
```

Read the list. Remove anything that isn't a real gap. Then sort what's left into three groups:

- **By hand** — one value in one file. Fix it yourself now.
- **By prompt** — the same fix in many places, or a change that needs markup.
- **Back to the doc** — the result follows DESIGN.md, but it doesn't work. Fix the rule first.

## Prompt B — correct

```text
Fix only the gaps below. Nothing else.

[paste the rows you kept for "by prompt"]

RULES:
- Tokens only. If a fix needs a value that has no token, stop
  and tell me.
- Change only the files named in the rows.
- After the fix, re-check those rows and tell me if any is
  still open.
```

## Prompt C — record

```text
Update CHANGELOG.md at the root with tonight's work. Use the
commit history and the reports from this session.

One entry per change:
date | file | what changed | DESIGN.md section | made by (AI or
by hand) | why

Then two short lists:
- Open — gaps still not fixed, with where and what.
- DESIGN.md — rules that turned out missing or unclear, with a
  proposed wording for each. Do not edit DESIGN.md; I will.

For the manual edits: I made these by hand —
[list them: file, what, why]. Mark them "by hand".
```

## Why the prompts are shaped like this

- **Evaluate without changing anything.** A model that finds and fixes in the same step decides for you which gaps are real. Separating the two keeps the judgement yours.
- **Three levels.** A component can follow its rule and still clash with the one next to it; a screen can look right in the normal state and fall apart when a train is cancelled. Each level catches what the others miss.
- **The gap in four parts.** Where, what it is, what it should be, which rule. "The badge looks off" gives a guess; "`delay-badge`, cancelled, background #D32F2F, should be `--color-cancelled`, §1" gives the fix.
- **"Rule missing or unclear" is a separate list.** Some gaps are not implementation mistakes — the document didn't say. Those go back to DESIGN.md, not into the code.
- **By hand is a real option.** Changing `--space-md` from 12px to 16px takes five seconds in the file and five minutes through a prompt. It costs no tokens, and it changes only what you change.
- **Record who made each change.** The agent doesn't know about your manual edits unless it reads them. A CHANGELOG that marks "by hand" keeps the next prompt from quietly undoing your fix — and next week, in Refinement, it shows where the time went.

## The test

Give the CHANGELOG and DESIGN.md — without the prototype — to a colleague and ask: "What changed tonight, and why?" If they can answer, the record is complete. Then open the prototype and switch through every state one last time.

Commit: `Second iteration + CHANGELOG`.

---

*Example material for Lesson 09 — Implementation. Adapt the levels, the states and the file names to your own project.*
