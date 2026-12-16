# Chapter 4 — Scaffolding

← [Back to index](course-design-with-ai.md) | Prev: [Chapter 3 — Specification](03-specification.md) | Next: [Chapter 5 — Direction](05-direction.md)

**Prototype setup → technical structure**

The temporary supporting structure: not yet the product, but the skeleton on which the product will grow.

---

## Topics

### What scaffolding means — in software and in design

Scaffolding in construction is a temporary structure that lets workers reach and build the permanent one. In software, it refers to the auto-generated skeleton a framework produces as a starting point — the base structure before any real logic is added. In this process, it means exactly that: the structural groundwork that lets the prototype grow without everything collapsing every time something is changed.

Being able to read a project's structure, understanding where a certain piece of logic lives, finding one's way among files, is exactly the same kind of ability a designer exercises when opening a well-organized Figma file and immediately knowing where to intervene without scrolling through the entire document. The difference is that the object being examined is not a frame, but a folder of files. Moving through it with the same ease is what makes it possible to intervene with precision, instead of proceeding by trial and error — and this holds for the person working on the project, but even more markedly for the model that is generating and modifying the code.

---

### Why project structure has a real cost

The most common mistake when starting to generate code with an agent is cramming everything into a single file: one `index.html` containing markup, stylesheets, and JavaScript logic all mixed together. It is the most immediate choice, and for a very small project it can seem harmless. But it has a significant consequence once the project grows: any change, however minimal — a single style rule, a single function — forces the model to read the entire file, because it has no way of knowing in advance which portion concerns the request.

This cost shows up on three levels:

- **Time** — the model has to process far more text than necessary for every change.
- **Precision** — irrelevant context gets mixed in with what is actually relevant, degrading the quality of the output.
- **Cost** — every token read and generated has a price. A poorly structured project makes every operation more expensive than it needs to be.

---

### How to structure a project in practice

The first step is separating what has no reason to stay together: markup, style, and logic in distinct files — the classic separation between HTML, CSS, and JavaScript. This alone significantly reduces how much irrelevant text the model has to process for every change.

A further step, and a more effective one, is organizing the project around **web components**: self-contained units that encapsulate markup, style, and behavior for a single part of the interface, isolated from the rest and reusable wherever needed. A request to modify a single interface element requires the model to read only the component representing it, not the entire page hosting it. The benefit in terms of time, precision, and cost is even more pronounced.

Web components are a particularly natural approach for anyone coming from design, and not only for a technical reason: they reproduce in code exactly the same concept of component anyone who works with Figma already knows. A Figma component is a self-contained, reusable unit that, when modified, automatically updates every instance using it. A web component does exactly this, in code rather than on a design board. For a designer, this means reasoning about project structure with the same mental model already developed elsewhere.

---

### Coordinating with development — without letting it steer

Even while working with attention to structure, it is good practice to check with whoever will handle the actual development of the product, to see whether there are organizational conventions that could be reused later — instead of having to be rewritten from scratch at the production stage. Catching a compatible architecture early saves everyone work down the line.

This exchange, though, should never shift the goal of this stage. The purpose of Scaffolding remains building the groundwork to verify UX and UI — not anticipating technical architecture decisions that belong to a different moment and a different competence. If the dialogue with development starts steering choices toward production concerns rather than validating interaction logic, that is the signal the boundary between the two is blurring, and it needs to be reestablished.

---

### A special case: mobile projects

Building Scaffolding directly with native mobile languages (Swift for iOS, Kotlin for Android) is technically possible but brings along a complexity that rarely pays off at this stage: compilation times, the need for a simulator, a much slower iteration cycle.

In most cases, the more efficient choice is to simulate the mobile environment while continuing to use web languages — reproducing the dimensions, proportions, and typical behaviors of a mobile interface without paying the cost of a native compilation environment. To correctly guide the model, accompany the project with a dedicated instructions file that states the environment characteristics explicitly: reference screen dimensions, expected behavior of typical touch gestures, navigation conventions specific to the platform. This file becomes the specification for the environment within which all subsequent requests will be interpreted.

---

### Exercise

Generate a scaffolding from the specification produced in Chapter 3. Choose your tool, set up the project structure with separate files for markup, style, and logic, and organize it around components. Pass the specification to the model to generate the base interaction logic. Evaluate the output against the spec: does the scaffolding do what the spec says?

---

## Notes

---

## References

- [Article 04 — The structure that holds the project together](../knowledge-base/articles/04.md)
