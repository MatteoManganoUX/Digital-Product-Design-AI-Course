---
title: "Example prompt — Write the map"
activity: example-prompt
source: "Course material — Lesson 07 · Scaffolding"
author: "Edoardo Torda — example material"
channel: course
method: prompt example
tags: [prompt, scaffolding, agents-md, structure, mobile-environment]
confidence: high
grade: tertiary
status: complete
related: [prompt-02-scaffold.md, prompt-03-evaluation.md, ../lesson-06/prompt-01-specification.md]
---

# Example prompt — Write the map

The first step of the hands-on: before a single component exists, the project gets its map. The AGENTS.md at the root tells every future session — yours and the model's — where things live, how they are named and what is not allowed. If your product lives on a phone, the same file carries the environment section. The agent drafts; the structure is yours.

## The prompt

```text
You are working in my repository for a course project on
redesigning one moment of the daily rail commute in Milan.

Input: my specification — the units, grouped by feature, with
their source lines. Read it before writing anything. Do not write
any code yet.

TASK — write AGENTS.md at the root of the repository:

1. Structure: the folder tree of the scaffold, one line per entry
   explaining its job:
   - index.html — composition only: component tags in order,
     no logic, no style
   - components/ — one file per component, named after it
   - styles/tokens.css — the few global variables, greybox values
   - data/ — mock JSON, one file per data source
   - spec/ — the specification, next to the code it describes
2. Components: propose the list of components the spec needs —
   one per piece of interface — with a kebab-case tag name
   (e.g. <departure-board>, <delay-badge>) and the spec units
   each one will implement.
3. Rules, stated as short imperatives:
   - plain HTML, CSS and JavaScript — no framework, no build step,
     nothing to install; the project opens in a browser
   - one component per file; no inline styles; no data hard-coded
     inside components
   - every component starts with a header comment listing the spec
     unit IDs it implements
   - mock data covers every condition the spec names, reachable
     through a state switch (URL parameter)
   - no style beyond greybox until Direction
   - commit before every generation step
4. Environment — ONLY if the product is a mobile app, add a section:
   - reference device and size (e.g. 390 × 844), safe areas,
     notch, home indicator
   - touch: tap targets of at least 44 pt, no hover; what each
     gesture does — swipe back, pull to refresh, long press
   - navigation: tab bar, stacks, sheets; back behaviour on iOS
     vs Android — say which platform the prototype follows

RULES:
- Short and scannable: the file is read at the start of every
  session — every line must earn its place.
- Propose, do not decide: where the component split is ambiguous
  (one component or two?), mark it [open] — I decide.
- Traceable: every component in the list names at least one spec
  unit. A component without a unit is deleted, not defended. A
  unit without a component is a gap — list it.
- Structure, never stack: no framework, no library, no backend
  decision appears in the file.

FINALLY:
- Coverage: every spec unit, and the component that will
  implement it.
- Count: components proposed, units covered, units without a
  component, [open] choices.
```

## Why the prompt is shaped like this

- **The map comes before the code.** Every session with the model starts from zero; the AGENTS.md is the project's memory. Written first, it fixes the structure before the model has a chance to improvise one — and it is the guardrail that keeps the structure from eroding over eight weeks of changes.
- **No code yet.** Splitting the step from generation keeps the decisions visible: you read the component list and the rules before anything is built, when changing them costs a line, not a refactor.
- **Components follow the spec, not the screen.** Each component names the units it implements — traceability enters the structure before it enters the code. The coverage list shows both failure modes: a component nobody asked for, a unit nobody will build.
- **The rules are imperatives, not explanations.** "One component per file, no framework, no inline styles" — short lines the model can follow, and you can check, without interpretation.
- **The environment is a spec too.** For mobile, the section states the device, the touch rules and the navigation conventions once, so every later request is read inside that environment instead of guessed.
- **[open] marks split proposing from deciding.** Where the boundary between two components is a judgement call, the model marks it and leaves it to you — the same propose/don't-decide split that has run through every lesson since the features.

## The test

Open the AGENTS.md cold, as if you had never seen the project: can you say, for any spec unit, which file will hold it? If not, the map is not a map. Then read the rules: could the model break one without you noticing? A rule you cannot check is a wish. And close every [open] before step two — an [open] left in the map is a structural decision the model will make for you in the next prompt.

---

*Example material for Lesson 07 — Scaffolding. Adapt the folder tree, the component names and the environment section to your own specification.*
