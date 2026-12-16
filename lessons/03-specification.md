# Chapter 3 — Specification

← [Back to index](course-design-with-ai.md) | Prev: [Chapter 2 — Synthesis](02-synthesis.md) | Next: [Chapter 4 — Scaffolding](04-scaffolding.md)

**Turning insights into specs and requirements → the core of the method**

The conceptual heart of Spec Driven Design. Synthesis is formalized into written requirements that are verifiable, shareable, and — above all — promptable.

---

## Topics

### What a specification is — and what it is not

Specification is the step that closes the first part of the process and opens directly onto actual design work. This is where touchpoints, features, and user stories get transformed into prompts that describe the product's functioning logic. The word "logic" here should be understood in the most literal sense possible: what the product does, in what sequence, in response to which conditions — without yet addressing how it will be technically built.

This is a point worth being precise about, because it is easy to confuse a specification of this kind with a technical document. It is not one. A prompt written at this stage does not mention which programming language will be used, does not describe the backend architecture, does not specify which database will hold the data. It describes only logic: when a user performs a certain action, what happens; which states a given interface element can take on; which conditions determine which behavior. It is a purely functional description, deliberately stripped of implementation details, because its purpose is not to say *how* to build the product, but *what* the product needs to do.

---

### The spec as a shared language

A specification written this way serves three audiences simultaneously: the designer who writes it, the developer who will eventually build it, and the AI that will generate the first prototype from it. For it to work for all three, it needs to be:

- **Verifiable** — every requirement must be checkable: either the product does what it says, or it doesn't.
- **Shareable** — written in plain language, with no assumptions about who is reading it.
- **Promptable** — structured so that it can be passed directly to a language model as context, without needing to be rewritten or summarized first.

The spec is the artifact that makes the rest of the process possible. If the spec is vague, everything downstream is vague. If the spec is precise, everything downstream has something solid to build on.

---

### The spec as the successor to the wireframe

In traditional design, the wireframe served exactly this function: communicating a product's structure and behavior without yet committing to visual style or technical detail. A wireframe would say "here is a button that leads to this screen," without saying how that button would be drawn or which technology would make it work. The specification produced at this stage serves the same conceptual function, but with a level of detail a traditional wireframe could never reach.

A classic wireframe, however accurate, remains a static artifact: it shows screens and arrows, but it cannot precisely describe every logical condition, every edge case, every variation in behavior depending on system state. A carefully written prompt can do exactly that, because structured natural language allows conditions, exceptions, temporal sequences, and relationships between elements to be described with a level of granularity a box connected by an arrow could never represent.

The result is that the prototype generated from these specifications fulfills the same historical function as the wireframe — communicating what the product does before dealing with how it will look — but with a far greater degree of functional detail.

---

### Anatomy of a good spec

Each specification unit should describe:

- **The actor** — who is performing the action (a specific user type, the system itself, a third-party trigger)
- **The action** — what the actor does or what event occurs
- **The response** — what the product does in return
- **The conditions** — under what circumstances this behavior applies, and what happens in edge cases
- **The state changes** — what is different in the system after this interaction

### Stories and units: not one-to-one

A specification unit describes one behavior, not one user story. The relation between the two is many-to-many: several user stories often ask for the same behavior from different angles — different circumstances, different values — and converge into a single unit; a single story can ask for more than one behavior and feed several units. Writing one unit per story by default either duplicates logic across units or crams several behaviors into one.

What keeps this safe is traceability in both directions. Every unit cites all the stories it serves, each with its touchpoint and quote; every story in the reduced set feeds at least one unit. A unit with no story behind it is a wish; a story with no unit is a requirement that was silently dropped.

Functional specs describe behavior. Visual specs — when needed — describe appearance constraints: not a finished design, but the parameters within which a design must operate (max line length, required contrast ratios, mandatory persistent elements).

---

### Versioning and maintaining specs

A spec is a living document. As the project progresses, decisions made during implementation, refinement, or validation will feed back into it. Keeping the spec updated is what preserves the traceability chain: from the current interface, back through implementation, back to the original research data. A spec that is abandoned after Scaffolding is a spec that has already started lying.

---

### Exercise

Transform the synthesis document from Chapter 2 into a structured specification. Identify the behaviors your user stories ask for and write one spec unit per behavior, following the anatomy above — merging stories that ask for the same behavior, splitting stories that ask for several. Group units by feature. Verify that every spec unit can be traced back to all the stories it serves, their touchpoints and, from there, to source material from Ingestion — and that every story is covered by at least one unit.

---

## Notes

---

## References

- [Article 03 — From raw data to product logic](../knowledge-base/articles/03.md)
