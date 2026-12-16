---
title: "Example prompt — Run the verifiability pass"
activity: example-prompt
source: "Course material — Lesson 06 · Specification"
author: "Alberto Andreetto — example material"
channel: course
method: prompt example
tags: [prompt, verification, specification, edge-cases]
confidence: high
grade: tertiary
status: complete
related: [prompt-01-specification.md, ../lesson-05/prompt-05-prioritisation.md]
---

# Example prompt — Run the verifiability pass

The homework B prompt: the spec, stress-tested. Run it after the units exist — every unit attacked: how it could fail, what it doesn't cover, what it says that no one could ever check. The model attacks; the designer repairs.

## The prompt

```text
You are working in my research repository for a course project on
redesigning one moment of the daily rail commute in Milan.

Input: my specification document — the units, grouped by feature,
with their source lines. Read all of it before attacking any of it.

TASK — run the verifiability pass:

1. For each unit, answer three questions:
   - How could it fail? At least one way the product could break
     this unit in use.
   - What is missing? Which condition, edge case or state change
     the unit needed but does not have.
   - What is uncheckable? Which requirement is stated so that no
     one could ever test whether the product does it.
2. Output a markdown table, one row per unit:

   | unit | how it fails | what's missing | what's uncheckable | severity |

RULES:
- Attack the writing, not the idea: whether the feature is good was
  decided in Ideation. Your job is whether the unit is written as
  behaviour.
- Evidence first: an edge case is a real objection only if the
  unit's own conditions can reach it. No horror scenarios the
  story cannot produce.
- Severity honest: [fatal] the unit breaks, [fixable] the unit
  needs a line, [note] worth knowing. No drama.
- Do not repair: you find the failures, I fix the units. Mark what
  is wrong and where — propose nothing rewritten.
- The source line is your scope: a unit that cannot be traced to
  at least one story is itself a finding — the first one to report.
  So is a story in the reduced set that feeds no unit.

FINALLY:
- Rank the three worst units — the ones closest to [fatal].
- Count: units checked, failures found, uncheckable requirements,
  units missing a traceable source, stories feeding no unit.
```

## Why the prompt is shaped like this

- **The attack is bounded by evidence.** "No horror scenarios the story cannot produce" keeps the model's imagination inside the unit's own conditions — the same fence that kept ideation anchored and synthesis extractive. An adversarial pass without a fence is just noise with confidence.
- **Attack the writing, not the idea.** The feature's worth was decided on three axes in Ideation; this pass asks one thing only: is the unit written as behaviour — checkable, complete, reachable. The division keeps the model from relitigating decisions it doesn't own.
- **Do not repair.** The model finds, the designer fixes — the propose/don't-decide split, at its most literal. A pass that rewrites what it criticizes has quietly made the decisions too.
- **The untraceable unit is the first finding.** A unit missing its source line fails the pass before any behaviour question is asked — the chain is the first thing verified, every time, in every lesson since Synthesis.
- **Severity honest, no drama.** [fatal] / [fixable] / [note] — the same marking discipline as [strong]/[weak], [risky], [narrow]: honest marks, not hopeful ones, and not theatrical ones.

## The test

Take the worst [fatal] unit and repair it yourself — by hand, not by prompt: the pass is only useful if the repair is yours. Then run the pass again on that unit alone: did the failure die, or just move? A unit that survives three passes with nothing left above [note] is verified — which is the word the next lessons will need when they build on it.

---

*Example material for Lesson 06 — Specification. Adapt the three questions and the severity marks to your own specification document.*
