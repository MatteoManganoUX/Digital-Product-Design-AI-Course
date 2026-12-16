# Lesson 04 — Synthesis · Slide specification

> Source material: `lessons/02-synthesis.md` (chapter), `knowledge-base/plan.md` session 4 (principle, goals).
> Conventions: follows `deck/lesson-03.html` — same components, same rhythm, 32 slides, 1920×1080.

**Session:** Lesson 04 — Synthesis · 3 hours
**Central principle (plan):** AI can accelerate the movement from evidence to patterns, but the designer remains responsible for deciding which patterns become meaningful insights.

**Structure — two moments:**

1. Students in class — the point of where we are (homework reviewed)
2. What we touch today (agenda)
3. **Theory, part one** — the chain from evidence to user stories
4. **Hands-on 01** — touchpoints, extracted by hand (~20 min)
5. **Break** (~10 min)
6. **Theory, part two** — AI-assisted synthesis, extractive prompting
7. **Hands-on 02** — features, user stories, the check (~35 min)
8. Wrap-up and homework

**Schedule:** Where you are (15 min) · Theory part one (50 min) · Hands-on 01 (20 min) · Break (10 min) · Theory part two (45 min) · Hands-on 02 (35 min) · Wrap-up (5 min).

---

## 01 · COVER — `slide-cover`

- `lesson="Lesson 04"` · `bottom-text="Synthesis — Your evidence, your patterns, your judgment."`
- Headline: "Digital Product Design **in the AI Era**" (light span on first phrase).

## 02 · AGENDA — `slide-agenda` · title "Tonight."

Eight `ag-item`s, `num` = time. **Listed column-major** — left column top→bottom, then right column; the component interleaves them into the grid automatically:

1. `15 min` **Where you are** — The homework reviewed — the point of where we are
2. `50 min` **Theory, part one** — The chain from evidence to user stories
3. `20 min` **Hands-on 01** — Touchpoints, extracted by hand
4. `10 min` **Break** — Ten minutes
5. `45 min` **Theory, part two** — AI-assisted synthesis, extractive prompting
6. `35 min` **Hands-on 02** — Features, user stories, the check
7. `5 min` **Wrap-up** — What good looks like, homework

## 03 · THE PRINCIPLE — `slide-statement` · label "04 — Synthesis" · source "Central principle"

Light first line, bold second (inverted convention, `display:block;margin:0`):

> *(light)* AI can accelerate the movement from evidence to patterns,
> **but the designer remains responsible for deciding which patterns become meaningful insights.**

## MOMENT ONE — OPENING

## 04 · SECTION — `slide-section` · label "Section 01"

- Title: "Where you *are.*"
- Desc: In class, base committed, gaps known. The point of where we are: the collection is complete — from tonight the material becomes structure. Two moments around one break: the chain first, then the machine on the chain.

## 05 · WHAT YOU BROUGHT — `slide-list` · columns 2

Title: "What you *brought.*" Five items, bold leads:

- **The research plan.** Questions, methods — the container everything answers to.
- **The completed human-led research.** At least two interviews and one observation — transcripts in `/transcripts`, derived notes in `/notes`.
- **The expanded AI-led research.** At least three more sources — every citation verified one by one.
- **The gaps note.** Open questions, weak sources, contradictions — committed, not hidden.
- **The map and the network.** `index.md` current, notes cross-linked, one vocabulary.

## MOMENT ONE — THEORY, PART ONE

## 06 · SECTION — `slide-section` · variant light · label "Theory — Part one"

- Title: "The chain, *part one.*"
- Desc: One chain from evidence to user stories: synthesis as translation — then the three outputs, one growing out of the next. Where the product must be present, what it must do there, and why it matters to the person using it.

## 07 · TRANSLATION, NOT INTERPRETATION — `slide-split` · label "02 — From evidence to structure"

Left title: "Translation, *not interpretation.*" Four `kv-row`s:

- **The leap** — synthesis is not reading impressions into data. It is translation: every step transforms the material into a more structured form while staying connected to the step before.
- **The units** — raw insights, still tied to the context where they emerged, become distinct units: individually traceable, already oriented toward design.
- **The question** — at every point in the process: *can I trace this back to what the data actually said?*
- **The rule** — a statement that cannot be traced to evidence is not synthesis. It is opinion with formatting.

## 08 · ONE CHAIN, THREE LINKS — `slide-split` · label "02 — From evidence to structure"

Left title: "One chain, *three links.*" Four `kv-row`s:

- **Evidence → touchpoint** — the moment of contact becomes visible in the data: a quote, an observation, a recurring behaviour.
- **Touchpoint → feature** — the capability responds to that moment. Its origin is checkable, not asserted.
- **Feature → user story** — the story names who, in what circumstance, and why it matters.
- **The chain** — any item, picked at random, walks back to source in steps you can count. That is the whole method.

## 09 · SECTION — `slide-section` · variant light · label "The three outputs"

- Title: "The three *outputs.*"
- Desc: Touchpoints, features, user stories — three categories, each with a precise role. One grows out of the next: where the product must be present, what it must do there, and why it matters to the person using it.

## 10 · TOUCHPOINTS — `slide-split` · label "02 — The three outputs"

Left title: "Touchpoints — *where the product must be present.*" Four `kv-row`s:

- **What it is** — every moment in which a person interacts, directly or indirectly, with what is being built.
- **What it is not** — not yet a function, not yet an interface. It is the recognition that at a certain moment there is an occasion for interaction the product needs to handle.
- **Why first** — correctly identifying touchpoints maps *where* the product needs to be present — before deciding what it needs to do there.
- **From the data** — touchpoints come from the raw material of Ingestion: quotes, observations, recurring behaviours — not from brainstorming.

## 11 · FEATURES — `slide-split` · label "02 — The three outputs"

Left title: "Features — *anchored, not invented.*" Four `kv-row`s:

- **What it is** — the concrete capabilities the product must offer to respond to what happens at each touchpoint.
- **The traceable origin** — every feature traces back: which touchpoint requires it, and which piece of research made that touchpoint evident.
- **The difference** — traditionally features are defined by intuition or competitor comparison. Here the designer's judgment stays — but anchored to something verifiable.
- **The judgment** — this does not remove the designer's decision about what to build. It anchors it: what floats on sensibility alone is not a feature, it is a wish.

## 12 · CAPABILITY, NOT SOLUTION — `slide-split` · label "02 — The three outputs"

Left title: "Capability, *not solution.*" Five `kv-row`s — dos and don'ts with commute examples:

- **Do — the need** — "Explain the unquantified delay at the platform: what happened, how long, what she can do." A capability the moment calls for — it traces to her quote: *"delayed how much?"*
- **Don't — the solution** — "Push notification with an AI delay estimate and a recalculated route." An interface wearing a feature's clothes — nothing to trace, and nothing left to ideate.
- **Do — the need** — "Give the night-before planner trustworthy times for a shift that starts before dawn." The moment is real, the need is checkable — her note says she plans the evening before.
- **Don't — the solution** — "A smart alarm that auto-books her regular train." One answer, decided in advance — the question next lesson asks is already answered.
- **The test** — delete every implementation word. If nothing is left, there was no feature there — only a solution in disguise.

## 13 · USER STORIES — `slide-split` · label "02 — The three outputs"

Left title: "User stories — *who, where, why.*" Four `kv-row`s:

- **What it is** — the format that translates a feature into an explicit need: who has it, in what circumstance, and what value they expect.
- **What it states** — not what the system must do. Who has the need, when, and why the capability matters to them.
- **Why this format** — further down the line it checks whether a design choice still addresses the original need — or has drifted away from it.
- **The classic form** — *As a* [who], *in* [circumstance], *I want* [capability], *so that* [value]. The "so that" is the part that catches drift.

## 13b · ONE MOMENT, THREE OUTPUTS — `slide-3col` · label "02 — The three outputs"

Title: "One moment, *three outputs.*" Three `col-item`s — one commuter thread through the whole chain (same example as slide 12):

- **Touchpoints** / *The moment* — she reads the board during a delay — "the board says delayed… delayed how much?" is her quote, in the transcript. Where the product must be present. Not yet a function.
- **Feature** / *The capability* — explain the unquantified delay: what happened, how long, what she can do. What the product must do at that moment — anchored to the touchpoint, no interface words.
- **User story** / *The need, stated* — as a commuter, during an unexplained platform delay, I want to know what happened and how long, so that I can decide what to do. Who, circumstance, value — the trace complete.

## MOMENT ONE — HANDS-ON 01

## 14 · HANDS-ON 01 — `slide-burst` · label "Hands-on 01"

- Title: "*Hands-on.* Twenty minutes."
- Desc: Touchpoints, by hand: your notes, your list, your citations. After the break, the same extraction with your agent — and the comparison is the lesson.

## 15 · TOUCHPOINTS, TIME-BOXED — `slide-list` · label "Hands-on 01 — task"

Title: "Touchpoints, *step by step.*" Five items:

- **01 — Open the base.** `index.md` first, then the notes it points to.
- **02 — Extract.** Every moment of contact between person and service — each one cites its note.
- **03 — Be specific.** When exactly it happens — not "delays" but "reading the board during a delay".
- **04 — Check.** Each touchpoint traces to a quote or an observation. Drop or mark what doesn't.
- **05 — Commit.** The touchpoints section, pushed. Twenty minutes, one section done.

## 16 · THE TOUCHPOINT CHECK — `slide-list` · variant dark · label "Hands-on 01 — the check"

Title: "Every touchpoint *traces.*" Four items:

- **Every touchpoint cites its note.** Filename and quote — named, not gestured at.
- **The moment is specific.** When exactly it happens — not a category, a moment.
- **No solutions smuggled in.** A touchpoint is an occasion for interaction — not a feature in disguise.
- **Duplicates merge.** Same moment from two sources: one touchpoint, two citations.

## 17 · BREAK — `slide-section` · label "Break"

- Title: "Ten *minutes.*"
- Desc: Then part two: AI-assisted synthesis, and the hands-on that finishes the document.

## MOMENT TWO — THEORY, PART TWO

## 18 · SECTION — `slide-section` · label "Theory — Part two"

- Title: "AI-assisted *synthesis.*"
- Desc: Same goal, new scale. The classic techniques still hold — what changes is the size of the corpus one designer can cluster, and how fast contradictions surface. The judgment stays human.

## 19 · SAME TECHNIQUES, NEW SCALE — `slide-split` · label "05 — AI-assisted synthesis"

Left title: "Same techniques, *new scale.*" Four `kv-row`s:

- **Still valid** — affinity mapping, clustering, how-might-we questions, insight statements. The goal of this stage has not changed.
- **What AI changes** — the scale at which clustering and pattern recognition can happen, and the speed at which contradictions across a large corpus of notes can surface.
- **What it does not change** — which patterns are meaningful and which are noise. That is not a scale problem.
- **The input** — hundreds of notes, one vocabulary: the base built in lessons 02 and 03 is exactly the corpus this assumes.

## 20 · THE DESIGNER VALIDATES — `slide-split` · label "05 — AI-assisted synthesis"

Left title: "The designer *validates.*" Four `kv-row`s:

- **The critical role** — validation. AI surfaces patterns efficiently; it cannot tell meaningful from noise.
- **The genuine tension** — a contradiction in the data can reveal a real user tension — or be an artifact of how a question was phrased. Telling them apart is judgment.
- **Where it lives** — that judgment belongs to the designer. It is the most important work of this stage.
- **The principle, again** — AI accelerates the movement from evidence to patterns. The designer remains responsible for which patterns become meaningful insights.

## 21 · EXTRACTIVE VS GENERATIVE — `slide-split` · label "05 — AI-assisted synthesis"

Left title: "Extractive, *not generative.*" Four `kv-row`s:

- **Extractive** — organise and transform what is already present: cluster it, structure it, quote it. This is synthesis prompting.
- **Generative** — ask the model to create new interpretations or proposals. Its place is the next phase — Ideation, not Synthesis.
- **The difference** — extractive keeps the trace: everything it produces is already in the material, with a source line. Generative breaks the trace by design.
- **The rule** — in synthesis, everything the model produces must already be in the material. If it is new, it belongs to the next lesson.

## 22 · THE FOUR RULES OF A SYNTHESIS PROMPT — `slide-split` · label "05 — AI-assisted synthesis"

Left title: "Four rules, *one prompt.*" Four `kv-row`s (from the plan's goals):

- **Define what to extract** — not "summarize the research" but "extract every moment of contact between commuter and service."
- **Reference the evidence** — specific sections and types: the interviews, the observation notes, the desk notes, the gaps note — named, not "the documents."
- **Require structured output** — structured lists, tables: formats that are easy to validate line by line.
- **Explicit source references** — every item cites its note, filename and quote. An item that cannot cite is an item that does not ship.

## 23 · THE PROMPT — TOUCHPOINTS — `slide-list` · columns 1 · label "05 — The prompts"

Title: "The prompt — *touchpoints.*" Five items: bold lead + verbatim prompt core in code chips (Task / Output / Rules / Finally / Full prompt — `wiki → examples → lesson-04 → prompt-touchpoints.md`). Source: `wiki/examples/lesson-04/prompt-touchpoints.md`.

## 24 · THE PROMPT — FEATURES — `slide-list` · columns 1 · label "05 — The prompts"

Title: "The prompt — *features.*" Five items: Input / Task / Output / Rules (anchor or drop, no competitor scanning, strong/weak marking) / Finally (dropped list). Source: `wiki/examples/lesson-04/prompt-features.md`.

## 25 · THE PROMPT — USER STORIES — `slide-list` · columns 1 · label "05 — The prompts"

Title: "The prompt — *user stories.*" Five items: Input / Task / The form (As a [who], in [circumstance], I want [capability], so that [value]) / Rules (no generic "user", "so that" traces to a quote) / Finally (untraceable features go back). Source: `wiki/examples/lesson-04/prompt-user-stories.md`.

## MOMENT TWO — HANDS-ON 02

## 26 · HANDS-ON 02 — `slide-burst` · label "Hands-on 02"

- Title: "*Hands-on.* Thirty-five minutes."
- Desc: The rest of the document: features anchored to your touchpoints, one user story per feature — then the check. Built with your agent, on the four rules.

## 27 · THE DOCUMENT, TIME-BOXED — `slide-list` · label "Hands-on 02 — task"

Title: "The document, *step by step.*" Four items:

- **01 — Features.** Anchor one or more features to each touchpoint — an unanchored feature is deleted, not defended.
- **02 — User stories.** One per feature: who, in what circumstance, why it matters.
- **03 — The check.** Walk every item back to source. Drop or mark what does not trace.
- **04 — Commit.** Push. The timestamp counts.

## 28 · THE CHECK IS THE POINT — `slide-list` · variant dark · label "Hands-on 02 — the check"

Title: "The check *is the point.*" Four items:

- **Every touchpoint traces.** To a quote, an observation, a source — named, not gestured at.
- **Every feature is anchored.** The touchpoint it answers and the evidence behind it are written next to it.
- **Every story is complete.** Who, circumstance, value — not a function description wearing a costume.
- **Contradictions stay marked.** Synthesis surfaces them at scale; it does not resolve them by fiat.

## WRAP-UP

## 29a · WHAT GOOD LOOKS LIKE TONIGHT — `slide-3col` · label "07 — Wrap-up"

Title: "What good looks like *tonight.*" Three `col-item`s:

- **Touchpoints** / *Mapped* — every moment of contact listed, each citing its source. The product's presence decided before its behaviour.
- **Features** / *Anchored* — every capability answers a touchpoint and names its evidence. Judgment anchored, not floating.
- **Stories** / *Complete* — who, where, why — the format that will catch drift later, when the design starts moving.

## 30 · ONE LAST THING — `slide-list` · label "04 — One last thing"

Title: "One last *thing.*" Four items — the research-interface prompt, given on Slack, presented while it uploads:

- **What it builds.** Your whole base as one self-contained `research.html` — no server, no build, opens by double-click, works offline.
- **What it keeps.** The chain: every row links to the note it cites, every note back to its rows. Citations visible, contradictions still marked.
- **What it adds.** One search field, live filter — type a phrase from a quote, see every row that leans on it. The traceability check at click speed.
- **What it is not.** Not a product, not a prototype — an instrument for the method. Search finds, it does not interpret. The content is the design.

Source: `wiki/examples/lesson-04/prompt-research-interface.md`.

## 31 · CLOSING — `slide-closing` · eyebrow "Digital Product Design in the AI Era — Lesson 04"

Title: "Before *next session.*" Three `closing-card`s:

- **Homework A** — Complete the synthesis document: every touchpoint, feature and user story committed — every item traceable to source.
- **Homework B** — Run the traceability check: pick three items at random and walk them back to the note and quote they came from. Fix what breaks.
- **Homework C** — Bring the unresolved contradictions — marked, not flattened. Next lesson: Ideation Lab — from structure to concepts, .

---

*Specification for Lesson 04 — Synthesis, two-moment structure. Content from `lessons/02-synthesis.md` and `knowledge-base/plan.md` session 4; format follows `deck/lesson-03.html`.*
