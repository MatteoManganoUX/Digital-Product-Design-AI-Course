# Chapter 5 — Direction

← [Back to index](course-design-with-ai.md) | Prev: [Chapter 4 — Scaffolding](04-scaffolding.md) | Next: [Chapter 6 — Implementation](06-implementation.md)

**Logic, style, and UI design with moodboards → extended art direction**

Deciding "what the product will be" at the level of behavior and visual language. The phase closest to the designer's curatorial judgment.

---

## Topics

### What art direction is — and how it extends to functional logic

At this point in the process, the prototype tells the story of what the product does. It works, it responds to user actions the way the specifications intended — but it doesn't yet have a face. Direction is the phase in which that face is decided, before it is applied. It is the moment of "what will this product look and feel like?" — answered not through pixels, but through decisions: which references matter, what they say about the product, and how they translate into principles that can guide everything downstream.

Spec Driven Design introduces nothing new here compared to traditional design practice, and that is exactly how it should be. Recognizing an effective visual direction, choosing which references to keep and which to discard, remains a human judgment shaped by experience. What changes is what happens *after* those references are collected.

---

### Building an effective moodboard

The starting point is the familiar one: a moodboard built by collecting references — patterns, solutions, styles — that match the tone the product is meant to have. Tools vary (Arena, Pinterest, a simple folder of screenshots), and the choice of tool matters less than the rigour of the selection.

Not every reference collected deserves to become actual direction. Narrowing the field to the ones that truly matter is already a first act of design. The selection that survives should cohere around a recognizable sensibility — not a mood in the decorative sense, but a precise set of answers to design questions: what kind of density? what relationship between content and space? how much visual hierarchy? what emotional register?

---

### Annotating references: making the moodboard machine-readable

Every saved reference gains value once paired with a note: what specifically stands out about that image, what part of it should carry over into the product, or simply a description of what made that reference worth keeping. Annotating references is not tidiness for its own sake — it is what makes the moodboard readable later on by something other than a human eye.

A visual language model can read and interpret an image and return a textual description automatically. It still helps to pair that automatic description with personal observations, since a model describes what it sees — not necessarily why that particular detail caught the eye of the person who saved it. The annotation is where the designer's judgment gets preserved.

---

### From moodboard to direction document

The selected, annotated references become the basis for a written direction document — often called `DESIGN.md` or `StyleGuide.md`. This document puts style principles into writing: palette, typography, recurring interaction patterns, the overall tone of the interface. It is not an illustrated moodboard for a presentation. It is a document meant to be read by a language model during later iterations — its job is to guide the agent in applying style, improving interaction patterns already present in the prototype, and keeping the interface consistent with itself across every screen.

What goes into it:

- **Palette** — primary, secondary, surface, and state colors, with notes on their intended use and emotional register.
- **Typography** — typeface choices, scale relationships, hierarchy logic.
- **Spacing and density** — how tight or open the interface should feel, and what that communicates.
- **Interaction patterns** — how the product moves and responds: transitions, states, feedback.
- **Tone** — the overall register: is it clinical or warm? dense or airy? assertive or gentle?

At this point it can also help to bring in existing Design System or UI kit libraries — whether as already translated tokens, a CSS file, or as markdown files — in the same way the moodboard was handled. The direction document becomes the single source of truth for all style decisions in the phases that follow.

---

### Using AI to explore direction variants

With a moodboard and initial notes in place, AI can be useful for exploring variants before committing: generating descriptions of alternative directions, surfacing tensions between references, or helping articulate why a certain combination of choices produces the effect it does. This is not generation for production use — it is a thinking tool, used to pressure-test the direction before it becomes the document that everything downstream depends on.

---

### The role of subjective judgment

Direction is the phase most resistant to full automation, and deliberately so. The choice of what a product should feel like is a curatorial decision — it involves taste, cultural context, an understanding of the audience, and a sense of what is appropriate for this specific product at this specific moment. These are not inputs an AI can supply. They are the designer's contribution, and they are what makes the direction document more than a style guide: it is a design position.

---

### Exercise

Produce a direction document for your brief. Build a moodboard of 15–20 references, annotate each one, narrow the selection to the 6–8 that best represent the direction, and write the `DESIGN.md` file from them. The document should be specific enough that someone who has not seen the moodboard could understand exactly what design decisions it encodes.

---

## Notes

---

## References

- [Article 05 — From logic to style](../knowledge-base/articles/05.md)
