---
title: "Example prompt — Evaluate the scaffold against the spec"
activity: example-prompt
source: "Course material — Lesson 07 · Scaffolding"
author: "Edoardo Torda — example material"
channel: course
method: prompt example
tags: [prompt, evaluation, scaffolding, specification, edge-cases]
confidence: high
grade: tertiary
status: complete
related: [prompt-02-scaffold.md, ../lesson-06/prompt-02-verification.md]
---

# Example prompt — Evaluate the scaffold against the spec

The last step of the hands-on and homework B: the scaffold, checked against the units it claims to implement. Run it after you have clicked through it yourself — the model walks the code against the spec; you walk the interface with your hands. The model finds; you repair.

## The prompt

```text
You are working in my repository for a course project on
redesigning one moment of the daily rail commute in Milan.

Input: the specification in spec/, the scaffold — index.html,
components/, data/ — and AGENTS.md. Read all of them before
judging any of them.

TASK — evaluate the scaffold against the specification:

1. For each spec unit, check the scaffold:
   - Implemented? Which component claims it in its header — and
     does the code actually do it?
   - Response: does the product respond as the unit says, in the
     order it says?
   - Conditions: is every condition and edge case reachable
     through the mock data and the state switch — and does it
     behave as written?
   - State changes: is the state after the action what the unit
     says it should be?
2. Then check the structure against AGENTS.md: one component per
   file, no inline styles, no data inside components, no framework,
   spec IDs in every header.
3. Output a markdown table, one row per finding:

   | unit | component | what's wrong | type | severity |

   type: missing / incorrect / unreachable / untraced / structure

RULES:
- The spec is the reference, not your taste: judge whether the
  scaffold does what the unit says — not whether the unit is a
  good idea, and not how it looks. Greybox is expected.
- Evidence first: every finding names the file and the line or
  the state where it shows. No finding without a place.
- Severity honest: [breaks] the unit's logic fails, [gap] the unit
  is incomplete or unreachable, [note] worth knowing. No drama.
- Do not repair: you find, I fix. Propose nothing rewritten.
- The chain first: a component that names no spec unit, or a unit
  no component claims, is the first finding to report.

FINALLY:
- The short list: the findings marked [breaks], each tied to its
  spec unit — the ones to fix before the next lesson.
- Units where the spec itself turned out to be the problem —
  ambiguous or contradictory once built. These go back to the
  spec, not to the code.
- Count: units checked, units fully passing, findings by type,
  findings by severity.
```

## Why the prompt is shaped like this

- **The spec is the reference.** The units were written to be verifiable — now they are verified. The evaluation asks one thing: does the scaffold do what the unit says, under its conditions? Taste and looks are out of scope; Direction owns those.
- **Unreachable is a failure.** An edge case that exists in the spec but cannot be reached through the data has never been tested. The "unreachable" type makes the state switch part of the check, not a convenience.
- **The structure is evaluated too.** AGENTS.md is a set of rules; a rule that is never checked erodes. One pass per evaluation keeps the skeleton separated for the weeks of changes it has to survive.
- **Do not repair.** The model finds, the designer fixes — the same split as last week's verifiability pass. A pass that rewrites what it criticizes has quietly made the decisions too.
- **Some findings go back to the spec.** Building a unit is the hardest test it gets: a contradiction that survived the verifiability pass shows up the moment it has to run. The living document gets its first real feedback from downstream.
- **The short list is the homework.** Fix what breaks the logic; keep the rest on the list. An honest, short list is what good looks like tonight — not a scaffold with nothing left to find.

## The test

Take the first [breaks] finding and reproduce it yourself, in the browser, with the state switch — if you cannot see it, the finding is not evidence yet. Fix it by hand or with a scoped prompt that names the component and the unit, then run the evaluation again on that unit alone: did the failure die, or move to another file? And read the spec-side findings carefully: each one is a change to the specification, committed with the code.

---

*Example material for Lesson 07 — Scaffolding. Adapt the finding types and the severity marks to your own specification and scaffold.*
