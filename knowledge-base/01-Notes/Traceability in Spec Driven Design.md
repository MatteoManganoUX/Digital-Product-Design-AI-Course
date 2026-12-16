---
title: "Traceability in Spec Driven Design"
tags: [spec-driven-design, data, method, principle]
status: draft
source: "articles/01.md, articles/03.md"
---

# Traceability in Spec Driven Design

## Summary

The traceability principle states that every artifact in the design process must be traceable, without interruption, back to the research data that generated it. It is the most important architectural principle of [[Spec Driven Design]].

## Details

In the traditional design process, research data is collected and then interpreted once: the interpretation becomes an autonomous artifact (insight, persona, journey map) that from that point on lives a life of its own. Whoever designs the interface works on the interpretation, not on the original data. Every further step — from synthesis to a guiding principle, from the principle to an interface decision — introduces information loss.

With AI involved at every phase, this loss is no longer inevitable. The complete traceability chain is:

```
raw research data
  → [[Synthesis]] (touchpoints, features, user stories)
    → [[Specification]] (functional prompt)
      → [[Scaffolding]] (logical prototype)
        → [[Implementation]] (styled interface)
```

In every direction along the chain it is always possible to answer the question: "why is this component built this way?" — by tracing back to the original research data.

## Practical implication

Three activities that in traditional design were treated as secondary become central:

1. **Creating data** — the quality of what is collected at the start determines the quality of everything that comes after.
2. **Maintaining data** — research data that has not been updated is not simply "less reliable": it is an active input producing the wrong interfaces.
3. **Using data** — having good data is not enough if, at the moment of design decisions, one reverts to gut instinct and ignores what has been gathered.

## Links

- [[Spec Driven Design]]
- [[Data as the Central Thread in Design]]
- [[Ingestion]]
- [[Specification]]
