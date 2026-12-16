# Lesson 06 — Specification · Slide specification

> Source material: `lessons/03-specification.md` (chapter), `knowledge-base/plan.md` session 6 (goal, principle, blocks).
> Conventions: follows `deck/lesson-05.html` — same components, same rhythm, 23 slides, 1920×1080.

**Session:** Lesson 06 — Specification · 3 hours
**Central principle (plan):** A good specification translates design intent into behaviour that can be understood, implemented and evaluated by people and AI.
**Key principle (plan):** A specification is not a prompt written once and then discarded. It is a living design document that continues to evolve throughout implementation, refinement and validation.
**Goal output (plan):** one spec unit per behaviour — several user stories can feed one unit, and one story can feed several — grouped by feature, complete anatomy (actor, action, response, conditions, edge cases, state changes), source references to every contributing story, its touchpoint and original material; every story in the reduced set covered by at least one unit.

**Structure — five theory blocks + one guided exercise, no break (per plan):**

1. Where you are — the concept document reviewed (15 min)
2. What a specification is — and what it is not; the shared language (45 min)
3. Anatomy — the wireframe's successor, the five parts, functional then visual (30 min)
4. From user story to specification — one worked unit (30 min)
5. Versioning, maintenance and traceability — the living document (30 min)
6. **Hands-on** — the guided exercise: one unit per behaviour, grouped by feature (30 min)
7. Wrap-up and homework

**Schedule:** Where you are (15 min) · What a spec is (45 min) · Anatomy (30 min) · From story to spec (30 min) · Living document (30 min) · Hands-on (25 min) · Wrap-up (5 min).

---

## 01 · COVER — `slide-cover`

- `lesson="Lesson 06"` · `bottom-text="Specification — Your stories, their logic, one living document."`
- Headline: "Digital Product Design **in the AI Era**" (light span on first phrase).

## 02 · AGENDA — `slide-agenda` · title "Tonight."

Eight `ag-item`s, `num` = time, listed chronologically (first half renders left column, second half right):

1. `15 min` **Where you are** — The concept document reviewed, the point of tonight
2. `45 min` **What a spec is** — And what it is not; the three readers it serves
3. `30 min` **Anatomy** — The five parts of a unit — and the wireframe's old job
4. `30 min` **From story to spec** — Many stories, one unit — the worked example
5. `30 min` **Living document** — Versioning, feedback, traceability
6. `25 min` **Hands-on** — One unit per behaviour, grouped by feature
7. `5 min` **Wrap-up** — What good looks like, homework

## 03 · THE PRINCIPLE — `slide-statement` · label "06 — Specification" · source "Central principle"

Light first line, bold second (inverted convention):

> *(light)* A good specification translates design intent into behaviour
> **that can be understood, implemented and evaluated — by people and AI.**

## BLOCK 01 — WHERE YOU ARE

## 04 · SECTION — `slide-section` · label "Section 01"

- Title: "Where you *are.*"
- Desc: The concept document committed — direction chosen, reduced set, cut list kept. Tonight the reduced set becomes logic: what the product does, in what sequence, under which conditions — in language a developer, a designer and a machine can all read. From tonight, everything downstream reads from one document.

## 05 · WHAT YOU BROUGHT — `slide-list` · columns 2

Title: "What you *brought.*" Five items, bold leads:

- **The concept document.** The chosen direction, the reduced feature set, the cut list — every choice with reasons.
- **The ideation record.** The raw list, the agent's list, the clusters — the map of the space you did not enter.
- **The stories, still anchored.** Each feature's story with its touchpoint and quote — the chain that tonight becomes logic.
- **The contradictions, still marked.** Carried through synthesis and ideation — tonight they become edge cases.
- **The reduced set, committed.** What the prototype carries — and nothing more.

## BLOCK 02 — WHAT A SPECIFICATION IS (45 min)

## 06 · SECTION — `slide-section` · variant light · label "Theory — The definition"

- Title: "What a specification *is.*"
- Desc: The step that closes the design-research arc and opens onto design work: the stories become the product's functioning logic — what it does, in what sequence, in response to which conditions. Never how it is built.

## 07 · WHAT, NEVER HOW — `slide-split` · label "02 — What a specification is"

Left title: "What, *never how.*" Four `kv-row`s:

- **What it is** — the product's functioning logic: what it does, in what sequence, in response to which conditions — logic in the most literal sense.
- **What it is not** — not a technical document: no language, no backend, no database. It never says how the product is built — how belongs to Scaffolding and Implementation.
- **The turn** — the last document about the problem, the first about the product: synthesis behind, design work ahead.
- **The unit** — one unit per behaviour, not per story: several stories can feed one unit, and one story can feed several. Grouped by feature — the reduced set, written as behaviour.

## 08 · THREE READERS, ONE TEXT — `slide-split` · label "02 — What a specification is"

Left title: "Three readers, *one text.*" Five `kv-row`s:

- **The readers** — the designer who writes it, the developer who will build it, the AI that generates the first prototype from it. One text, three audiences.
- **Verifiable** — every requirement checkable: either the product does what it says, or it doesn't — nothing in between survives.
- **Shareable** — plain language, no assumptions about who reads it. If it needs a meeting to be understood, it is not written yet.
- **Promptable** — structured to pass to a model as context — no rewriting, no summarizing first.
- **The rule** — vague in, vague out: a vague spec makes everything downstream vague. A precise one gives everything downstream something solid to build on.

## BLOCK 03 — ANATOMY (30 min)

## 09 · SECTION — `slide-section` · variant light · label "Theory — The anatomy"

- Title: "The *anatomy.*"
- Desc: The unit of specification and its five parts — and why the wireframe's old job now belongs to structured language: conditions, exceptions, sequences — a granularity boxes and arrows never had.

## 10 · THE WIREFRAME'S SUCCESSOR — `slide-split` · label "03 — The anatomy"

Left title: "The wireframe's *successor.*" Four `kv-row`s:

- **The old job** — the wireframe: structure and behaviour without visual style or technical detail — "here is a button that leads to this screen", not how it's drawn.
- **The old limit** — a static artifact: screens and arrows, while every condition, edge case and state-dependent behaviour stayed in someone's head.
- **The new reach** — structured natural language: conditions, exceptions, temporal sequences, relationships — a granularity a box and an arrow could never carry.
- **The continuity** — the prototype generated from these specs does the wireframe's work: what the product does, before how it looks — with far greater functional detail.

## 11 · THE FIVE PARTS — `slide-split` · label "03 — The anatomy"

Left title: "The five *parts.*" Five `kv-row`s — the anatomy, verbatim:

- **The actor** — who performs the action: a specific user type, the system itself, a third-party trigger.
- **The action** — what the actor does, or what event occurs.
- **The response** — what the product does in return.
- **The conditions** — under which circumstances the behaviour applies — and what happens in the edge cases.
- **The state changes** — what is different in the system after the interaction.

## 12 · ONE UNIT, WRITTEN — `slide-list` · columns 1 · label "03 — The anatomy"

Title: "One unit, *written.*" Five items — the anatomy instantiated, one item per element, on the night-before planner thread (the other commute story from lesson 04):

- **Actor.** The shift worker, planning the evening before a shift that starts before dawn.
- **Action.** Saves her regular train in the night-before planner.
- **Response.** The system shows the departure time and the platform — trustworthy, from the official timetable, marked as such.
- **Conditions.** Only for a saved regular train. Edge case: the morning timetable not yet published — the planner says so, and never guesses.
- **State changes.** The train saved; the plan visible on the night-before view; the story marked planned.

## 13 · FUNCTIONAL, THEN VISUAL — `slide-split` · label "03 — The anatomy"

Left title: "Functional, *then visual.*" Four `kv-row`s:

- **Functional specs** — describe behaviour: the five parts, nothing else. Tonight's document.
- **Visual specs** — when needed: appearance constraints, not a finished design — the parameters within which a design must operate.
- **The form they take** — max line length, required contrast ratios, mandatory persistent elements — numbers and rules, not screens.
- **The order** — function first: the logic this lesson writes is what every later visual decision is checked against.

## BLOCK 04 — FROM STORY TO UNIT (30 min)

## 14 · SECTION — `slide-section` · variant light · label "Theory — The bridge"

- Title: "From story *to unit.*"
- Desc: The bridge tonight runs over one thread: the stories that ask for the same behaviour converge into one unit — actor, action, response, conditions, state — with every source attached. Stories and units are not one-to-one. The commute, carried all the way down.

## 15 · MANY STORIES, ONE UNIT — `slide-split` · label "04 — From story to unit"

Left title: "Many stories, *one unit.*" Five `kv-row`s — the worked example, same thread as lessons 04–05, showing the many-to-one relation:

- **The stories** — two stories, one behaviour. During an unexplained delay, the commuter wants what happened and how long; on the platform, she wants whether her train still runs. Both ask the board to explain itself.
- **The behaviour** — actor: the commuter reading the board. Action: opens the delay detail. Response: cause, current estimate and whether the train still runs, in plain language.
- **The conditions** — during any delay or change on the board. Edge case: no estimate yet — the system says so, and never invents one.
- **The state** — the delay explained; the badge cleared; both stories answered — written down, because the next unit depends on it.
- **The reference** — the unit cites every story it serves, each with its touchpoint and quote — "delayed how much?" among them. Many-to-one, the chain intact.

## 16 · HOW A SPEC FAILS — `slide-split` · label "04 — From story to unit"

Left title: "How a spec *fails.*" Five `kv-row`s — the verification move, taught before it is practiced (source: `wiki/examples/lesson-06/prompt-02-verification.md`):

- **The move** — read the conditions column and ask: how could the product break this unit in use? If you cannot say how it fails, you cannot check it.
- **What's missing** — the condition, edge case or state change the unit needed but does not have — the silence between the lines.
- **What's uncheckable** — the requirement no one could ever test. "The interface should feel responsive" is a mood, not a behaviour — it goes back, rewritten.
- **The marks** — [fatal] the unit breaks, [fixable] it needs a line, [note] worth knowing — honest severity, no drama.
- **The fence** — attack the writing, not the idea: the feature's worth was decided in Ideation. No horror scenarios the story cannot produce.

## BLOCK 05 — VERSIONING AND TRACEABILITY (30 min)

## 17 · SECTION — `slide-section` · label "Theory — Versioning"

- Title: "A living *document.*"
- Desc: A specification is not a prompt written once and discarded. It evolves through implementation, refinement and validation — or it has already started lying.

## 18 · VERSIONED, OR LYING — `slide-split` · label "05 — The living document"

Left title: "Versioned, *or lying.*" Five `kv-row`s:

- **The principle** — a living design document: it continues to evolve throughout implementation, refinement and validation.
- **The feedback** — decisions made downstream feed back into it: the interface changes, the spec changes — or the spec drifts into fiction.
- **The chain** — from the current interface, back through implementation, back to the spec, back to the research data. Traceability survives only if the spec survives.
- **The rule** — a spec abandoned after Scaffolding is a spec that has already started lying.
- **The practice** — versioned with the code, updated whenever behaviour changes, committed — like everything else in this course.

## BLOCK 06 — HANDS-ON, THE GUIDED EXERCISE (25 min)

## 19 · HANDS-ON — `slide-burst` · label "Hands-on"

- Title: "*Hands-on.* Twenty-five minutes."
- Desc: The guided exercise: your concept document becomes the specification — one unit per behaviour, fed by the stories that ask for it, grouped by feature, every unit carrying its sources. Then the pass: attack what you wrote, fix what breaks. The anatomy is behind you; the logic — and the doubt — are yours.

## 20 · THE SPECIFICATION, TIME-BOXED — `slide-list` · label "Hands-on — task"

Title: "The specification, *step by step.*" Five items:

- **01 — Open.** The concept document: the reduced set, and the stories behind it.
- **02 — Write.** Gather the stories that ask for the same behaviour; write one unit for each behaviour: actor, action, response, conditions, state changes — grouped by feature.
- **03 — Reference.** Every unit cites all its stories, each with touchpoint and quote. Then the coverage: no story left without a unit.
- **04 — Verify.** Attack what you wrote: how could each unit fail, what's missing, what's uncheckable — fix the fatals.
- **05 — Commit.** The specification section, pushed — written once, verified once, living from tonight.

## WRAP-UP

## 21 · THE SPEC IS THE POINT — `slide-list` · variant dark · label "Hands-on — the check"

Title: "The spec *is the point.*" Four items:

- **Every unit answers its stories — every story is covered.** At least one story behind each unit, at least one unit for each story. A unit with no story behind it is a wish wearing a format.
- **Every requirement is checkable.** Either the product does what it says, or it doesn't — nothing in between.
- **The edges are covered.** The contradictions carried from research became the edge cases — marked, not smoothed.
- **The chain survives the turn.** Interface ← spec ← story ← touchpoint ← quote — from tonight, downstream reads from this document.

## 22 · WHAT GOOD LOOKS LIKE TONIGHT — `slide-3col` · label "06 — Wrap-up"

Title: "What good looks like *tonight.*" Three `col-item`s:

- **Units** / *Complete* — one per behaviour, however many stories feed it — the full anatomy: actor, action, response, conditions, state changes.
- **Document** / *Grouped* — units by feature, one vocabulary — the reduced set, specified as behaviour.
- **Chain** / *Carried* — every unit cites all its stories, touchpoints and quotes — no story left uncovered, traceability intact.

## 23 · CLOSING — `slide-closing` · eyebrow "Digital Product Design in the AI Era — Lesson 06"

Title: "Before *next session.*" Three `closing-card`s:

- **Homework A** — Complete the specification: every story in the reduced set covered by at least one unit, grouped by feature — every unit with all its source references.
- **Homework B** — Run the verifiability pass: three units at random — for each, say how it could fail. If you cannot say how it fails, it cannot be checked.
- **Homework C** — Version the spec with the repository and keep it living: every change that touches behaviour feeds back into it. Next lesson: Scaffolding — from logic to structure, .

---

*Specification for Lesson 06 — Specification, five theory blocks and one guided exercise. Content from `lessons/03-specification.md` and `knowledge-base/plan.md` session 6; format follows `deck/lesson-05.html`.*
