# Chapter 2 — Synthesis

← [Back to index](course-design-with-ai.md) | Prev: [Chapter 1 — Ingestion](01-ingestion.md) | Next: [Chapter 3 — Specification](03-specification.md)

**Refining data → identifying patterns and priorities**

Bringing together heterogeneous data to surface patterns, priorities, and contradictions to resolve. Transforms a large volume of data into a manageable number of verifiable statements.

---

## Topics

### From collection to understanding

If Ingestion produces abundant but still unprocessed material, Synthesis is the moment that material begins to turn into something that can actually be used for designing. This is where raw insights — still tied to the specific context in which they emerged — become a more advanced version of the data: distinct units, individually traceable, and already oriented toward design.

The conceptual leap of synthesis is not interpretation in the impressionistic sense — it is translation. Every step transforms the material into a more structured form while keeping it connected to the step before. The key question at every point in the process is: can I trace this back to what the data actually said?

---

### The three output categories

Three categories of output characterize this stage, and each has a precise role.

**Touchpoints** identify the points of contact between the user and the product: every moment in which a person interacts, directly or indirectly, with what is being built. A touchpoint is not yet a function, and it is not yet an interface: it is the recognition that, at a certain moment in the user's journey, there is an occasion for interaction the product needs to handle. Correctly identifying touchpoints, starting from the raw data gathered in Ingestion, means precisely mapping where the product needs to be present — before even deciding what it needs to do there.

**Features** grow out of this mapping: they are the concrete capabilities the product must offer to respond to what happens at each touchpoint. Unlike how features are often defined in traditional design — by intuition or by comparison with competitors — here every feature has a traceable origin. One can always trace back which touchpoint requires it, and which piece of research data made that touchpoint evident. This does not remove the designer's judgment about which features to build and which not to, but it anchors that judgment to something verifiable, instead of leaving it to float on personal sensibility alone.

**User stories** complete the picture by translating features into a format that explicitly describes the user's need and the value they expect to get, not just the technical function to be built. A well-written user story at this stage does not simply state what the system must do: it states who has that need, in what circumstance, and why that capability matters to them. This is the format that makes it possible, further down the line, to check whether a design choice actually addresses the original need or has drifted away from it along the way.

---

### Classic UX synthesis techniques and how AI changes them

Affinity mapping, clustering, how-might-we questions, and insight statements are all still valid — the goal of this stage hasn't changed. What AI changes is the scale at which clustering and pattern recognition can happen, and the speed at which contradictions across a large corpus of notes can be surfaced.

The designer's critical role here is in validation. AI can surface patterns efficiently, but it cannot tell you which patterns are meaningful versus which are noise, or which contradiction in the data reveals a genuine user tension versus which one is an artifact of how a question was phrased. That judgment belongs to the designer, and it is the most important work of this stage.

---

### Prompt engineering for synthesis

Querying the knowledge base built in Ingestion requires a different kind of prompting than asking an AI to generate content. The goal is not to produce something new — it is to extract and structure what is already in the material. Good synthesis prompts are precise about what they're looking for, reference specific sections or types of data, and ask for output in formats that are easy to validate (structured lists, tables, explicit citations back to the source material).

---

### Exercise

Using the knowledge base built in Chapter 1, produce a synthesis document with three sections: a list of touchpoints derived from the research, a feature list anchored to those touchpoints, and a set of user stories (one per feature). Every item must be traceable back to at least one piece of source material.

---

## Notes

---

## References

- [Article 03 — From raw data to product logic](../knowledge-base/articles/03.md)
