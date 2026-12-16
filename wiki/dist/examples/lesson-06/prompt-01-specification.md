---
title: "Example prompt — Write the specification"
activity: example-prompt
source: "Course material — Lesson 06 · Specification"
author: "Alberto Andreeto — example material"
channel: course
method: prompt example
tags: [prompt, specification, spec-units, user-stories]
confidence: high
grade: tertiary
status: complete
related: [prompt-02-verification.md, ../lesson-05/prompt-06-concept.md, ../lesson-04/prompt-user-stories.md]
---

# Example prompt — Write the specification

The hands-on prompt: the concept document becomes the specification. The agent holds the format — the anatomy, the grouping, the source lines — while you hold the logic: what happens, under which conditions, at the edges. Every unit is a draft until you commit it.

## The prompt

```text
You are working in my research repository for a course project on
redesigning one moment of the daily rail commute in Milan.

Input: the concept document — the chosen direction, the reduced
feature set, the cut list — and the synthesis document behind it:
touchpoints, user stories, quotes. Read both before writing a line.

TASK — write the specification:

1. Read the user stories in the reduced set and identify the
   behaviours they ask for. Stories that ask for the same behaviour
   converge into one unit; a story that asks for several behaviours
   feeds several units. Draft one specification unit per behaviour,
   in this anatomy:
   - actor: who performs the action
   - action: what the actor does, or what event occurs
   - response: what the product does in return
   - conditions: when the behaviour applies — and the edge cases
   - state changes: what is different afterwards
2. Group the units by feature, in the order of the reduced set.
3. Output one markdown table per feature:

   | unit | actor | action | response | conditions & edges | state changes | source |

RULES:
- One unit per behaviour, not per story. The relation is
  many-to-many: when stories merge into one unit, or one story feeds
  several units, say so in the source line.
- Every unit's source line cites every story it serves, each with
  its touchpoint and the quote behind it. A unit without a source
  is deleted, not defended.
- Coverage: every story in the reduced set feeds at least one unit.
- Logic, never implementation: no language, no backend, no UI. If
  a row says how instead of what, it goes back.
- The edge cases come from the evidence: the contradictions and
  marks carried from the research are the first edge cases to
  write. Where the material is silent, write "unspecified" — do
  not invent.
- Propose, do not decide: the units are drafts. Where you had to
  choose between behaviours, mark the choice [open] — I decide.
- Verifiable by construction: every response and condition stated
  so it can be checked — either the product does it, or it doesn't.

FINALLY:
- List the stories that resisted becoming units — where the logic
  was too thin to write. Marked, not forced.
- Coverage map: each story, and the units it feeds.
- Count: stories in, units out, merged units, [open] choices, edge
  cases written.
```

## Why the prompt is shaped like this

- **The anatomy is the format, spelled cell by cell.** The agent's job is format-keeping, not logic-making: the five parts are the table columns, so a unit missing a part is structurally impossible — the same move as the source-per-row rules in every prompt since lesson 04.
- **Units follow behaviour, not stories.** Two stories that ask for the same thing are two reasons for one behaviour, not two units; one story that asks for two things feeds two units. Writing one unit per story would duplicate logic or cram it — the unit is cut where the behaviour is.
- **The source column enforces the chain.** Stories → touchpoints → quotes, carried into behaviour — the traceability that survived synthesis and ideation now survives the turn to logic, even when several stories converge. A unit without a source is deleted, not defended.
- **The coverage map closes the loop.** Many-to-many is only safe if nothing falls through: every story must land in at least one unit, and the map shows where.
- **Logic, never implementation.** The deck's line, repeated as a rule: how belongs to Scaffolding and Implementation. The prompt sends any row that says how back where it came from.
- **"Unspecified" instead of invented.** The marking-beats-guessing rule, translated for specifications: where the evidence is silent, the silence is written down — and it becomes someone's decision, later, on purpose.
- **[open] marks split proposing from deciding.** Where the model had to choose between plausible behaviours, the choice is marked and left to the designer — the same propose/don't-decide split that has run through every lesson since the features.
- **The resistant stories are the payload.** A story too thin to become a unit is a finding about the story — surfaced in cheap minutes now, not in Scaffolding when something is already being built.

## The test

Pick a unit at random and read only its conditions column: can you say how the product would fail it? If you cannot, the unit is uncheckable — it goes back. Then the source line: every story it serves, each with touchpoint and quote — or the unit is a wish wearing a format. Then the coverage map: a story that feeds no unit has been silently dropped. And the [open] marks are yours to close before you commit: an uncommitted [open] is a decision the machine made for you.

---

*Example material for Lesson 06 — Specification. Adapt the anatomy columns, the grouping and the [open] marking to your own concept document.*
