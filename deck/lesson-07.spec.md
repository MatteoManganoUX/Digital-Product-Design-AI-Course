# Lesson 07 — Scaffolding · Slide specification

> Source material: `lessons/04-scaffolding.md` (chapter), `knowledge-base/plan.md` session 7 (goal, principle, blocks), `knowledge-base/01-Notes/Scaffolding.md`, `knowledge-base/01-Notes/Web Components Analogy with Figma.md`, teacher's topic list ( brief).
> Conventions: follows `deck/lesson-06.html` — same components, same rhythm, 28 slides, 1920×1080.
> Topics marked **[proposed]** are additions beyond the chapter and the teacher's list — cut freely.

**Session:** Lesson 07 — Scaffolding · 3 hours
**Central principle (plan):** A well-structured prototype is not an early production system; it is a flexible environment for exploring and evaluating interaction decisions.
**Goal output (plan):** a project scaffold based on the specification; separate files for markup, styling and logic; a component-based structure; basic interaction logic generated from the specification; a first evaluation against the specification; a short list of missing or incorrect behaviours.

**Structure — five theory blocks + one guided exercise, no break (per plan):**

1. What scaffolding is — construction, software, design; scaffold, not product (30 min)
2. Why structure matters — the Figma-file analogy; the cost of one big file (30 min)
3. Structuring a project — plain web on purpose; components as in Figma; data, map, thread (30 min)
4. Scaffolding and development — what to anticipate, what to leave (30 min)
5. Mobile projects — native or web; the environment file (30 min)
6. **Hands-on** — generate the scaffold from the spec, evaluate against it (25 min)
7. Wrap-up and homework

**Teacher's topics → slides:**
- Agnostic, simple tech (HTML/CSS/JS) → 12, 13
- Modular structure: many specialised files, not one big one → 08, 09, 10, 15
- Web components ≈ Figma components → 14
- Mobile: native (Swift/Kotlin) vs HTML prototype → 22, 23, 24
- Scaffolding as the moment to talk to development, with common sense → 18–21

**[proposed] additions:** scaffold-not-product / greybox on purpose (06) · the extra hidden cost of large files — partial reads, over-rewrites (09) · mock data with every spec state + a state switch (16) · AGENTS.md as the project map, spec IDs in code, commit the skeleton (17) · native exception list + real-device check (23, 24) · gathering references for Direction as homework (28).

**Running example:** the commute product carried since lesson 04 — `<departure-board>`, `<delay-badge>`, `<night-planner>`; data states from lesson 06's units (on time, delayed, no estimate yet, cancelled, timetable not published).

---

## 01 · COVER — `slide-cover`

- `lesson="Lesson 07"` · `bottom-text="Scaffolding — From logic to structure, a skeleton built to be changed."`

## 02 · AGENDA — `slide-agenda` · title "Tonight."

1. `30 min` **What scaffolding is** — Construction, software, design — and what it is not
2. `30 min` **Why structure matters** — One big file, three costs
3. `30 min` **Structuring a project** — Plain web, components, data, the map
4. `30 min` **Talking to development** — What to anticipate, what to leave
5. `30 min` **Mobile projects** — Native or web — and the environment file
6. `25 min` **Hands-on** — A scaffold from the spec, checked against it
7. `5 min` **Wrap-up** — What good looks like, homework

## 03 · THE PRINCIPLE — `slide-statement` · source "Central principle"

> *(light)* A well-structured prototype is not an early production system.
> **It is a flexible environment for exploring and evaluating interaction decisions.**

## BLOCK 01 — WHAT SCAFFOLDING IS

## 04 · SECTION — `slide-section` dark · "Where you *are.*"
The spec committed: one unit per behaviour, every story covered. Tonight it gets a body — files, components, behaviour you can click. Not the product yet: the skeleton the product will grow on.

## 05 · THREE SCAFFOLDS, ONE IDEA — `slide-split`
In construction · In software · In this process · The test.

## 06 · SCAFFOLD, NOT PRODUCT — `slide-split` **[proposed]**
What it's for · What it is not · Greybox, on purpose · Disposable, not careless · The output.

## BLOCK 02 — WHY STRUCTURE MATTERS

## 07 · SECTION — light · "Why structure *matters.*"

## 08 · READ IT LIKE A FIGMA FILE — `slide-split`
The skill · The object · Two readers · The payoff.

## 09 · ONE BIG FILE, THREE COSTS — `slide-split`
The mistake · Time · Precision · Cost · The hidden fourth **[proposed]** (partial reads, over-rewrites, collateral damage).

## 10 · ONE FILE, ONE JOB — `slide-3col` dark
Level 0 Monolith · Level 1 Separated · Level 2 Components.

## BLOCK 03 — STRUCTURING A PROJECT

## 11 · SECTION — light · "Plain web, *on purpose.*"

## 12 · AGNOSTIC BY DESIGN — `slide-split`
The choice · Why simple · Why agnostic · What carries over · The trap.

## 13 · COMPONENTS, AS IN FIGMA — `slide-split`
Master · Instance · Override · Auto layout · Edit once.

## 14 · A PROJECT YOU CAN READ — `slide-list` 2 cols
index.html · components/ · styles/tokens.css · data/ · spec/ · AGENTS.md.

## 15 · DATA AND STATES, FAKED PROPERLY — `slide-split` **[proposed]**
The layer · The states · The switch · The reason.

## 16 · THE MAP AND THE THREAD — `slide-split` **[proposed]**
The map · Why it matters · Spec IDs · The chain · The undo.

## BLOCK 04 — TALKING TO DEVELOPMENT

## 17 · SECTION — dark · "Talking to *development.*"

## 18 · WHY NOW — `slide-split`
The moment · The question · The gain · The tone.

## 19 · ANTICIPATE, ASK, LEAVE — `slide-3col`
Anticipate (boundaries & naming, data shape, states) · Ask (design system, target platforms, constraints that change UX) · Leave (framework, backend, state libraries, performance, tests, deploy).

## 20 · STATEMENT
> *(light)* Anticipate what changes the experience.
> **Leave what only changes the code.**

## 21 · WHEN THE BOUNDARY BLURS — `slide-split`
The signal · The cost · The reset · The handover.

## BLOCK 05 — MOBILE

## 22 · SECTION — light · "Native, *or not yet.*"

## 23 · THE NATIVE TRAP — `slide-split`
The temptation · The cost · The trade · The exception **[proposed]**.

## 24 · THE ENVIRONMENT FILE — `slide-split`
The idea · Viewport · Touch · Navigation · In hand **[proposed]**.

## BLOCK 06 — HANDS-ON

## 25 · HANDS-ON — `slide-burst`

## 26 · THE SCAFFOLD, STEP BY STEP — `slide-list`
Map (5 min) · Generate (7 min) · Click (6 min) · Evaluate (4 min) · Commit (3 min).

## WRAP-UP

## 27 · WHAT GOOD LOOKS LIKE TONIGHT — `slide-3col`
Structure / Separated · Components / Traced · Behaviour / Checked.

## 28 · CLOSING — `slide-closing`
Homework A complete the scaffold · B the evaluation list · C one conversation with a developer + start collecting references for Direction ().

---

*Specification for Lesson 07 — Scaffolding. Full slide copy lives in `deck/lesson-07.html`.*
