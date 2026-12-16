# Chapter 7 — Refinement

← [Back to index](course-design-with-ai.md) | Prev: [Chapter 6 — Implementation](06-implementation.md) | Next: [Chapter 8 — Consolidation](08-consolidation.md)

**Visual refinement with traditional design in Figma → micro-details and perceptual consistency**

Refining the visual artifact: micro-details, spacing, perceptual coherence. The most "traditional" work in the process, where the designer takes direct control again.

---

## Topics

### Why manual refinement is still necessary

Implementation brings the prototype close to the direction. Refinement is what gets it all the way there. The gap between "close" and "there" is where the most characteristically human design work happens: reading a spacing as slightly too tight, noticing that two elements compete visually in a way that neither the spec nor the direction document anticipated, feeling that a color that was correct in isolation loses its quality in context.

These judgments are not articulable in advance — they emerge from looking at the thing. No prompt written before the fact can fully anticipate them, and no agent evaluating its own output can notice them reliably. Refinement is the stage where the designer's eye is the primary instrument, and where the work is slow and precise by design.

---

### What to look for in a generated interface

A useful starting point is a perceptual checklist — evaluated visually, not by comparing values in a file:

- **Typographic rhythm** — does the text feel like it breathes consistently? Are heading sizes proportional in a way that feels correct, not just mathematically correct?
- **Alignment** — are elements aligned in a way that produces a clear visual structure, or do slight misalignments accumulate into a feeling of disorder?
- **Density** — does the amount of content per screen feel appropriate for the type of product? Does padding feel consistent between similar elements?
- **Color in context** — do colors that were specified correctly read correctly when placed next to each other, on the actual backgrounds, at the actual sizes?
- **State coherence** — do hover, active, disabled, and error states feel like they belong to the same system?
- **Cross-screen consistency** — do recurring elements look and behave the same across all screens?

---

### The three paths to the final result

The last stretch of this phase — from styled prototype to definitive result — can be walked in more than one way, and the choice largely comes down to which one fits the designer's current skills and the nature of the correction to be made.

**Path 1: Continued conversation with the agent.** The prototype keeps getting refined through prompts, describing precisely what is wrong and what should replace it. This path works well, but its effectiveness is tied directly to one specific skill: being able to put into words what is wrong. Anyone who can pinpoint exactly why a spacing feels off or why a color does not work in context gets fast results. Anyone who struggles to translate a visual judgment they can feel but cannot yet argue for may find a real limit here.

**Path 2: Figma.** What was built on the code side gets imported into a Figma file, with every layer editable as if it had been drawn there from the start. From that point on, the work proceeds with the traditional tools of design: moving, aligning, adjusting every detail with the precision a designer is used to. Through the MCP protocol, changes made in Figma flow back to update the corresponding components in the code prototype, closing the loop between the two representations. This is the path that makes the most of the skills designers have already built — and it is exactly the reason the course includes both environments.

**Path 3: Direct code editing.** Intervening directly on the code when needed. A CSS file, in truth, is something within reach even of someone who has never written a line of code — and direct editing is cheaper (no credits, no tokens consumed) and often more precise than either of the other paths. It is also, gradually, the way to close the gap between designing and understanding how a product is actually built. This is worth naming directly: the Full Stack Designer that the field has discussed for years is not a distant aspiration — it is a practical outcome of a process like this, accumulated one small intervention at a time.

---

### When refinement becomes redesign

There is a moment in refinement where a correction that seemed minor reveals a deeper problem: the layout needs to change, not just the spacing; the component needs to be reconceived, not just adjusted. Recognizing this moment matters, because continuing to refine around a structural problem produces a result that looks more finished while remaining fundamentally flawed.

The signal is usually a correction that keeps getting undone: fixing one thing breaks another, and fixing that breaks the first again. When that pattern appears, stop and ask whether the issue is cosmetic or structural. If it is structural, go back to the specification and treat it as a validation failure — which it is.

---

### Exercise

Take the output of Implementation and run a refinement cycle using the path that fits your current skills. If using Figma, import the prototype, apply corrections, and verify that the changes are reflected correctly in the code. Evaluate the result against the direction document one final time. Document what changed between the Implementation output and the Refinement output, and why.

---

## Notes

---

## References

- [Article 05 — From logic to style](../knowledge-base/articles/05.md)
