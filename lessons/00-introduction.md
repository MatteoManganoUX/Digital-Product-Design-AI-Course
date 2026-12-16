# Chapter 0 — Introduction

← [Back to index](course-design-with-ai.md)

---

## Topics

- **Intro to AI**
  A working overview of the AI concepts that underpin the entire course. Not a deep technical dive, but enough shared vocabulary to talk about the tools with precision.
  - *What is an LLM* — how large language models work at a conceptual level: training on text, token prediction, why they're good at language tasks and where they break down.
  - *Local models vs. cloud models* — the difference between running a model on your own machine (Ollama, LM Studio) and using a hosted API (Claude, GPT-4o); when each makes sense in a design workflow, and what privacy and cost considerations apply.
  - *What is an MCP* — Model Context Protocol: the open standard that lets AI models connect to external tools and data sources. Why it matters for designers who want AI to act on their files, not just talk about them.
  - *What is a knowledge base* — how to give an AI persistent, structured access to your own material; the difference between RAG (Retrieval-Augmented Generation), fine-tuning, and a simple wiki or document store; which approach fits which use case in a design process.

- **Design end to end**
  For decades, design and development lived on opposite sides of a hard line — one side decided, the other built, and something always got lost in the handoff. Generative AI has dissolved that barrier, not gradually but all at once: a designer who can describe precisely what they want can now arrive at a working, deployable interface without ever having written production code from scratch. But the deeper shift isn't about speed or access to code — it's about data. For the first time, research data doesn't have to be interpreted once and then abandoned: it can be progressively transformed, staying traceable all the way from a raw interview to a shipped component. Spec Driven Design is built on exactly this principle: every artifact in the process must be traceable, without interruption, back to the data that generated it.

- **The method and its relationship with tools**
  The most common misreading of any AI-augmented design method is to immediately ask: which tool does it use? Spec Driven Design is deliberately agnostic with respect to the technology that carries it out — not because tools don't matter, but because a method that depends on a specific tool has an expiration date written into it from the moment it is published. The analogy is Atomic Design: Brad Frost described a way of thinking about interface composition, not a way of using Sketch. It survived the shift from Sketch to Figma for exactly that reason.
  - *Why a method cannot depend on a tool* — the speed at which AI tools change has no precedent in the history of digital design. Every stage of the process should be described by what goes in and what must come out, not by which specific tool makes it happen.
  - *Agnostic does not mean indifferent* — tool freedom does not remove the responsibility of choosing well. Different stages of the process require genuinely different types of capability: a model built for deep reasoning over long documents is not the right choice for generating visual assets, and using the wrong tool out of habit or convenience is a design decision in itself.
  - *Building your own tools* — until recently, building a custom work tool required technical skills most designers didn't have time to acquire. With AI involved at every stage, that barrier has shifted: anyone with a clear understanding of how their own process should work can now build an environment tailored exactly to it, instead of waiting for someone else to put the right product on the market.

- **The briefs**
  The course runs on real projects, not hypothetical ones. In this session, the available briefs are presented and discussed — each scoped to be completable within the course arc, each representative of a real product design challenge.
  - *Brief selection* — students choose the brief they'll work on for the rest of the course. The choice is intentional: working on something you're genuinely interested in produces better design decisions and more honest feedback loops.

---

## Notes

---

## References

- [Article 01 — Designing digital products when AI is everywhere](../knowledge-base/articles/01.md)
- [Article 02 — Method and tools](../knowledge-base/articles/02.md)
