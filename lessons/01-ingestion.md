# Chapter 1 — Ingestion

← [Back to index](course-design-with-ai.md) | Next: [Chapter 2 — Synthesis](02-synthesis.md)

**Research → acquiring raw material**

The moment when raw material — interviews, analytics, observations, benchmarks — enters the system with no processing yet. The name comes from data pipelines: here we don't judge or filter, we acquire.

---

## Slide plan — Lesson 02 · Ingestion

**Session:** Lesson 02 · 3h (3h)
**Central principle (opener):** Research quality depends on how evidence is collected, structured and made retrievable — not simply on how much material AI can process.
**Outcomes (from the plan):** each student leaves with a research plan, one sample human-led research note, one sample AI-led research note, and the initial knowledge-base structure — all committed to the repository.

**Deck target:** `deck/lesson-02.html` · ~27 slides · components per `deck/DECK-SYSTEM.md` · eyebrow label `02 — Ingestion`. The blocks below follow the plan's time slots one to one.

### Opening — 10 min

| # | Slide | Component | Content |
|---|---|---|---|
| 01 | Cover | `slide-cover` | Lesson 02 — Ingestion. Bottom text: “Human-led and AI-led research, the common format, and the knowledge base.” |
| 02 | Agenda | `slide-agenda` | The six blocks in order: Research with AI · Common format · Research workflow · Knowledge base · Tool selection · Practice. |
| 03 | The principle | `slide-statement` | “Research quality depends on how evidence is collected, structured and made retrievable — *not on how much material AI can process.*” |

### Block 01 — Research with AI — 30 min

| # | Slide | Component | Content |
|---|---|---|---|
| 04 | Section divider | `slide-section` | “Research *with AI.*” — The two modes of research, and where AI supports, leads, or stays out. |
| 05 | Two modes, two roles | `slide-split` | **Human-led** — interviews, observation, workshops: presence, trust, reading hesitation; AI supports (transcription, first-pass organising). **AI-led** — desk research, competitive analysis, trend mapping: volume, speed, pattern-finding; AI leads, a person steers and verifies. Both converge on the same output format. |
| 06 | What AI can do in research — the full overview | `slide-list` (2-col) | The complete capability map: **transcription** of interviews and field recordings · **summarisation and synthesis** of long documents · **clustering and pattern-finding** across many sources · **desk research and competitive analysis** with citations · **trend and market mapping** · **translation** of multilingual sources · **coding of open-ended survey responses** · **retrieval** over your own accumulated archive. Framed as: this is the full menu for the research phase — the rest of the lesson is about making it produce comparable evidence. |
| 07 | What AI cannot do | `slide-list` (dark) | Conduct the interaction · build trust · read a hesitation or a changed answer · notice what wasn't said · collect anything in the field. Structural limits of qualitative research, not temporary ones. |
| 08 | The activities, briefly | `slide-list` | The minimum vocabulary, one line each — **research plan** (questions, methods, timeline), **scripts and discussion guides**, **consent and recruiting**, **field documents**. Explicit framing: this is not a research-methods course; these are the containers the data layer expects to exist. |

### Block 02 — Common format — 30 min

| # | Slide | Component | Content |
|---|---|---|---|
| 09 | Section divider | `slide-section` (light) | “One *format.*” — Everything converges on the same structure, whatever its origin. |
| 10 | Why markdown | `slide-split` | Plain text, readable without software, diff-able in git — and the text language models are trained on in enormous quantity: they read and write it natively. |
| 11 | Anatomy of a research note | `slide-split` | The template, shown as a `code` block: metadata header (**source, date, channel, method, confidence, tags**) followed by body units, each with its own `##` heading — one unit = one complete meaning. |
| 12 | Metadata that scales | `slide-list` | Why the header is non-negotiable: comparability across sources · precise retrieval later · contradiction-spotting by field · the difference between a pile of files and a queryable data layer. |

### Block 03 — Research workflow — 30 min

| # | Slide | Component | Content |
|---|---|---|---|
| 13 | Section divider | `slide-section` | “Every material, *one treatment.*” — Interviews, notes, documents, observation, shadowing, mystery shopping: different origins, one destination. |
| 14 | The materials map | `slide-3col` | **Interviews** → verbatim transcript stored in `/raw` + derived structured note · **Observation** → field note, episodes as units · **Shadowing** → time-stamped episode log per session · **Mystery shopping** → experience log with touchpoint sequence · **Spontaneous notes** → same template, marked low confidence · **Documents and analytics** → sourced summary note with citations. One slide per the map, or two `slide-3col` passes if crowded. |
| 15 | The ideal workflow with AI | `slide-flow` | Plan → Collect → Transcribe → Structure → Link → Ingest. Each step's `label` carries who leads: human / human / **AI** / **AI first pass — human review** / AI / AI. The point: AI enters at every step *after* collection, and every step ends in the same format. |
| 16 | Transcripts are not notes | `slide-split` | Two-layer treatment: the raw transcript is an artifact (stored verbatim, never edited); the structured note is a derived view (units, quotes with timestamps, confidence). Never collapse the two. |

### Block 04 — Knowledge base — 30 min

| # | Slide | Component | Content |
|---|---|---|---|
| 17 | Section divider | `slide-section` (light) | “From files to *knowledge base.*” |
| 18 | RAG over your notes | `slide-split` | Retrieval breaks notes into fragments; retrieval quality depends directly on collection-time structure — a well-formed unit returns whole, an arbitrary cut returns mid-sentence. |
| 19 | The LLM wiki | `slide-split` | Cross-referenced notes as a network: every note a node, every update enriches the whole, contradictions surface at retrieval time instead of hiding. |
| 20 | A data layer that grows | `slide-list` (2-col) | The scalability rules: **one file per source** — never merge, never rewrite · **naming**: `YYYY-MM-DD-type-source.md` · **folders**: `/research/plan.md`, `/research/notes/`, `/research/transcripts/`, `/research/raw/` · **`index.md`** as the map — every note listed with type and status · **links between notes** so the network densifies as it grows · **constant metadata** so retrieval works at 10 notes or 200. |

### Block 05 — Tool selection — 30 min

| # | Slide | Component | Content |
|---|---|---|---|
| 21 | Section divider | `slide-section` | “Right tool, *right task.*” |
| 22 | Exploratory vs reasoning | `slide-split` | Web-access, citation-capable tools for desk research and competitive analysis · long-context reasoning tools for ten transcripts and pattern-finding · the choice follows the task, not habit — and every output converges into the common format regardless of tool. |
| 23 | Source quality and confidence | `slide-list` | Grade every source · record confidence in the note metadata · verify citations AI produces — hallucinated references are indistinguishable from real ones until checked · low confidence is a value, not an error. |

### Block 06 — Practice — 30 min

| # | Slide | Component | Content |
|---|---|---|---|
| 24 | Section divider | `slide-section` (light) | “*Your turn.*” — 25 minutes of work, 5 minutes of sharing. |
| 25 | The exercise, time-boxed | `slide-list` | **10 min** — define one human-led activity (interview, observation, workshop) and one AI-led activity (desk research, competitive analysis, trend mapping) around your brief; write the research plan · **10 min** — create the note skeletons with the common template; run the first AI-led pass and review it line by line · **5 min** — commit to the repository; update `index.md` · **5 min** — show the plan, the two notes and the KB skeleton. |
| 26 | What good looks like tonight | `slide-3col` | Research plan committed · two notes in the same format despite different origins · a data layer that can absorb the next hundred notes without changing shape. |

### Closing — last 5 minutes

| # | Slide | Component | Content |
|---|---|---|---|
| 27 | Homework | `slide-closing` | **A** — complete the human-led activity and commit the transcript + derived note · **B** — complete the AI-led activity and commit the sourced summary note · **C** — commit the initial knowledge-base structure (`plan.md`, `index.md`, folder skeleton). Next lesson: Research Lab — we work on your material. |

---

## Topics

### What research means in an AI-augmented process

Not all research benefits equally from the involvement of artificial intelligence, and pretending otherwise leads to collecting worse, not better. The first distinction to draw is between the two modes research can take.

**Human-led research** — user interviews, field observations, workshops conducted side by side with the people who will actually use the product — requires the ability to read a hesitation, to follow an unexpected thread that emerges halfway through a conversation, to build the trust needed for someone to share something they would never have written in a questionnaire. No tool, however sophisticated, replaces this kind of presence. Here AI stays in a supporting role: accurate transcription, a first pass at organizing the material gathered, never conducting the interaction itself.

**AI-led research** — desk research, competitive analysis, mapping market trends, reading industry reports — is a completely different category. These tasks require moving through large volumes of published material, spotting recurring patterns across different sources, and synthesizing information quickly at a scale no single researcher could read in full within the time a real project allows. Here AI does not support human work: it leads it, with a person steering the direction and critically evaluating its results.

The central point is not which mode is better — neither one is — but that both need to converge on the same output format.

---

### Types of input and how to structure them

An interview conducted in person and a competitive benchmark conducted with AI start from radically different processes, but they need to end up recorded in the same format. Otherwise the result is two archives speaking different languages: one made of discursive transcripts and scattered notes, the other made of automatically generated summaries — both hard to relate to each other further down the line.

**The common format is markdown.** It is not an arbitrary choice: markdown is plain text, readable by anyone without dedicated software, but it is also the kind of text language models are trained on in enormous quantity, and therefore understand and produce natively.

A well-structured research note opens with an explicit block of metadata — source, date, collection channel, confidence level — followed by the body of the observation, written in plain prose but organized into distinct units, each with its own heading. Whether the observation comes from an interview transcribed by a researcher or from a summary produced by a language model during desk research, what ends up archived has the same structure. This is what makes it possible to treat both types of data uniformly in the next stage.

---

### From collection to a knowledge base

Recording data in a shared format is the necessary condition, but not yet sufficient. For that material to become genuinely useful, it needs to flow into a knowledge base that grows over time, instead of remaining a collection of isolated files nobody rereads once they are archived.

**RAG (Retrieval-Augmented Generation)** applied to a base of markdown notes is what makes this possible. A RAG system breaks documents into fragments and makes them retrievable in response to a specific query. The quality of that retrieval depends directly on the work done during collection: notes already organized into distinct units with consistent metadata lend themselves to precise retrieval, because every fragment returned is a complete unit of meaning, not an arbitrary cut mid-sentence.

On top of this sits an **LLM wiki**: a structured, cross-referenced set of collected notes, meant to be queried by a language model on a single precise point, and updated incrementally as new research arrives. Every note is a node connected to other nodes. Every update enriches the whole network. Contradictions between old and new data surface at the moment of retrieval, instead of staying hidden until someone happens to notice them.

---

### Choosing the right tool for each type of collection

There is no single right tool in absolute terms. A tool built for exploratory search — with web access and the ability to cite up-to-date sources — is the natural choice for desk research and competitive analysis. A tool built for deep reasoning over long documents is the natural choice when analyzing ten interview transcripts in search of recurring patterns. The choice of tool should follow the nature of the task, not habit or convenience. And no tool produces value if its output does not eventually converge into the same shared format as everything else.

---

### Limits of AI in the acquisition phase

AI cannot replace the researcher in the room. It cannot read a hesitation, notice that someone's answer changed when the question was rephrased slightly, or build the kind of trust that makes a user share something genuinely unexpected. These are not limitations that better models will eventually overcome — they are structural features of what qualitative research is. Knowing where to keep AI out is as important as knowing where to let it lead.

---

### Exercise

Collect and organize raw material around your brief. Run at least one human-led session (interview, observation, or workshop) and one AI-led session (desk research, competitive analysis). Record both in markdown, using the same metadata structure. Build a first version of your knowledge base with the material gathered.

---

## Notes

---

## References

- [Article 03 — From raw data to product logic](../knowledge-base/articles/03.md)
