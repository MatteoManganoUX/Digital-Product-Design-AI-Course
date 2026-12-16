---
title: "Example prompt — Generate the scaffold"
activity: example-prompt
source: "Course material — Lesson 07 · Scaffolding"
author: "Edoardo Torda — example material"
channel: course
method: prompt example
tags: [prompt, scaffolding, components, mock-data, states]
confidence: high
grade: tertiary
status: complete
related: [prompt-01-map.md, prompt-03-evaluation.md, ../lesson-06/prompt-01-specification.md]
---

# Example prompt — Generate the scaffold

The second step of the hands-on: the specification becomes a skeleton you can click. The agent writes the files inside the structure the map fixed; you hold the boundaries, the states and the verdict. Commit before you run it — the history is your safety net when the model goes too far.

## The prompt

```text
You are working in my repository for a course project on
redesigning one moment of the daily rail commute in Milan.

Input: AGENTS.md at the root — the structure, the components, the
rules — and the specification in spec/. Read both before writing a
line. AGENTS.md is binding: if a request of mine contradicts it,
stop and tell me.

TASK — generate the scaffold:

1. Data: in data/, one mock JSON file per data source. Every
   condition the spec names becomes a data case — not just the
   happy path. For the departure board: on time, delayed, no
   estimate yet, cancelled, timetable not published.
2. State switch: a URL parameter (e.g. ?state=cancelled) that
   loads the matching data case, so every edge case is reachable
   in one click. List the available states in a comment in
   index.html.
3. Components: in components/, one file per component listed in
   AGENTS.md — markup, behaviour and component-scoped style
   together. Attributes carry the variations
   (e.g. <delay-badge status="delayed" minutes="12">). Every file
   opens with a header comment naming the spec unit IDs it
   implements.
4. Behaviour: implement each unit's logic — actor, action,
   response, conditions, state changes — as written in the spec.
5. Page: index.html composes the components in order — tags only,
   no logic, no style.
6. Tokens: styles/tokens.css with greybox values only — greys, one
   system font, a spacing scale.

RULES:
- Plain web: HTML, CSS, JavaScript. No framework, no library, no
  build step. The project opens by double-clicking index.html or
  through a simple local server.
- Logic, not looks: no colour, no imagery, no polish. Greybox on
  purpose — Direction is next week.
- The spec is the scope: implement what the units say, nothing
  more. No feature, screen or state the spec does not name. Where
  the spec says "unspecified", show a visible placeholder marked
  UNSPECIFIED — do not invent the behaviour.
- Components never hold data: they draw whatever the data says.
- If a unit cannot be implemented as written — contradictory,
  incomplete — do not guess: list it, and leave a TODO with the
  unit ID in the code.

FINALLY:
- File tree of what you created.
- Coverage: each spec unit, the component that implements it, and
  the state(s) that exercise it.
- List the units you could not implement, and why.
- Count: files created, components, units implemented, data
  states, units not implemented.
```

## Why the prompt is shaped like this

- **AGENTS.md is binding.** The map was written to be obeyed: the prompt makes the model read it first and stop on contradictions, so the structure decided in step one survives the first generation — and every one after.
- **Every condition becomes data.** The edge cases you wrote last week are only testable if the data can reach them. Mock data with the happy path only is a prototype that can never fail — which means it can never be checked.
- **The state switch makes edges cheap.** A URL parameter turns "cancelled" or "timetable not published" into one click — the evaluation in step three depends on it.
- **Spec IDs in every header.** Interface ← component ← spec unit ← story ← quote: traceability doesn't stop at the spec, it enters the code. When something breaks, the header says which unit to reread.
- **The spec is the scope.** "No feature the spec does not name" is the fence that keeps the model from building a product instead of a scaffold. "UNSPECIFIED" placeholders keep the silences of the spec visible, instead of filled with the model's guesses.
- **Greybox, on purpose.** No style means you judge the logic, not the looks. Tokens exist from day one so Direction can fill them without touching a component.
- **The unimplementable units are the payload.** A unit that cannot be built as written is a finding about the spec — surfaced now, in a TODO with its ID, not discovered in Implementation.

## The test

Open index.html in a browser — if it needs anything installed, the scaffold already broke a rule. Then open one component at random: does its header name its spec units, and does it hold any data of its own? Flip the state switch through every value: each one must render something, even if it is a placeholder. And read the coverage list against the spec — a unit with no component and no TODO has been silently dropped.

---

*Example material for Lesson 07 — Scaffolding. Adapt the data states, the component names and the state switch to your own specification.*
