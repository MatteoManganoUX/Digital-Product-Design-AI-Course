# Chapter 6 — Implementation

← [Back to index](course-design-with-ai.md) | Prev: [Chapter 5 — Direction](05-direction.md) | Next: [Chapter 7 — Refinement](07-refinement.md)

**Style implementation → working interface**

The direction is translated into a real, working interface: code, components, style applied systematically.

---

## Topics

### From skeleton to interface

At the end of Scaffolding, the prototype has structure and logic. At the end of Direction, there is a written document that encodes precisely what the product should look and feel like. Implementation is where those two things meet: the direction document is passed to the agent, and the prototype is transformed from a functional skeleton into something that begins to look like the product it is meant to become.

The change from Scaffolding to Implementation is not a structural one — the component organization, the file separation, the interaction logic all remain. What changes is the visual layer: color, typography, spacing, density, motion. The agent reads the direction document and applies its principles across every component and screen.

---

### Effective prompts for style implementation

Passing the direction document to the agent is not simply attaching a file. The prompts that drive Implementation should be specific about scope — which components, which screens, which properties — and should reference the direction document explicitly, citing the principles that apply to the change being requested.

A useful pattern is to work outward from the most foundational elements: global variables and tokens first (colors, type scale, spacing units), then the base components that use them (buttons, inputs, cards), then screen-level composition. This order ensures that every change builds on a consistent foundation, instead of applying the same style in slightly different ways across different components.

---

### Building a coherent component system with AI

The agent can produce a component that looks correct in isolation and still be inconsistent with the rest of the system — using a slightly different shade, a different radius, a slightly different spacing unit — because it is responding to a local prompt without access to the full picture. The designer's role in Implementation is to hold that full picture: checking every generated component not only against the direction document, but against all the other components that already exist.

Managing global style through design tokens — CSS custom properties or equivalent — reduces this problem significantly. When every component references the same variables, a change to the variable propagates everywhere, instead of requiring the same correction to be applied one component at a time.

---

### Iterating on output: the prompt → evaluate → correct cycle

Interpreting a style file written in natural language involves a margin of error, and it is not unusual for a first Implementation iteration to land close to the intended direction without hitting it exactly. This margin should not be treated as a flaw in the method, but managed with the same goal that guides every earlier stage: keeping the same level of control over the result that traditional design always guaranteed.

A designer used to building every pixel by hand in Figma has always had full control over the final result. Moving to a process that involves an agent should not mean accepting an approximate outcome in exchange for speed. The goal of Implementation stays the same: getting as close as possible to the designer's idea. Only the tool used to get there changes.

The cycle is: prompt → evaluate against the direction document → identify what is off → prompt again with a more specific correction. Precision in the evaluation step is what makes the subsequent prompt more effective.

---

### When to intervene manually

There are moments when a specific correction is faster and more accurate to make directly — editing a CSS variable, adjusting a spacing value — than to describe in a prompt, wait for regeneration, and evaluate again. Recognizing these moments is a skill. The decision is not ideological (AI vs. manual) but practical: which path gets to the right result most efficiently, with the least risk of introducing new inconsistencies elsewhere.

---

### Exercise

Pass the direction document from Chapter 5 to the agent and run a first style iteration on the scaffolding from Chapter 4. Start with global tokens. Then apply style to the base components. Evaluate the result against the direction document component by component, and run a second iteration to address what the first one missed.

---

## Notes

---

## References

- [Article 05 — From logic to style](../knowledge-base/articles/05.md)
