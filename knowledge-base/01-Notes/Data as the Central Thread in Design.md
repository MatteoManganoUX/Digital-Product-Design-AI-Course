---
title: "Data as the Central Thread in Design"
tags: [data, spec-driven-design, research, principle]
status: draft
source: "articles/01.md"
---

# Data as the Central Thread in Design

## Summary

The real revolution of AI in design is not that it can write code or generate interfaces. It is that, for the first time, data can stay at the center of the entire design process — from start to finish — without being translated and re-translated, losing pieces at every step.

## Details

In the classic design process, research data is collected and then interpreted by a person or team, and that interpretation becomes an artifact in its own right (insight, persona, journey map) that from that point on lives a life of its own. Whoever designs the interface works on the interpretation, not on the original data. Every further step — from synthesis to a generic guiding principle, from the principle to an interface decision — introduces information loss. If someone asked "why is it built this way?" the answers would get vaguer the further back they traced.

With AI involved at every phase of the process, this is no longer an inevitable trade-off. The full chain becomes:

- Research can become directly a set of structured prompts
- Prompts can become verifiable specifications
- Specifications can directly generate prototypes and interfaces
- It is always possible to trace back: from a component to the specification that generated it, from the specification to the research data that made it necessary

Data is not interpreted once and then abandoned: it is progressively transformed, while staying traceable the whole way through.

## Links

- [[Spec Driven Design]]
- [[Traceability in Spec Driven Design]]
- [[Ingestion]]
