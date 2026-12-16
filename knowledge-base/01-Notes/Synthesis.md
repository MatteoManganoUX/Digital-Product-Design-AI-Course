---
title: "Synthesis"
tags: [spec-driven-design, synthesis, research, method]
status: draft
source: "articles/03.md"
---

# Synthesis

## Summary

Synthesis is the second phase of [[Spec Driven Design]]: the moment when the raw material collected during [[Ingestion]] begins to turn into something that can actually be used for designing. Raw insights — still tied to the specific context in which they emerged — become distinct units, individually traceable, and already oriented toward design.

## The three output categories

### Touchpoints

The points of contact between the user and the product: every moment in which a person interacts, directly or indirectly, with what is being built. A touchpoint is not yet a function, and not yet an interface: it is the recognition that, at a certain moment in the user's journey, there is an occasion for interaction the product needs to handle. Correctly identifying touchpoints means precisely mapping where the product needs to be present — before even deciding what it needs to do there.

### Features

The concrete capabilities the product must offer to respond to what happens at each touchpoint. Unlike how features are often defined in traditional design — by intuition or comparison with competitors — here every feature has a traceable origin: one can always trace back which touchpoint requires it, and which piece of research data made that touchpoint evident. This does not remove the designer's judgment about which features to build, but it anchors that judgment to something verifiable.

### User Stories

Translate features into a format that explicitly describes the user's need and the value they expect to get — not just the technical function to be built. A well-written user story does not simply state what the system must do: it states who has that need, in what circumstance, and why that capability matters to them. This makes it possible, further down the line, to check whether a design choice actually addresses the original need or has drifted away from it.

## The logic of the process

The work of Synthesis is progressive translation:

```
raw data → touchpoints → features → user stories
```

Every step stays connected to the one before it. This is what distinguishes this synthesis from the traditional one, where the researcher's interpretation often became an isolated artifact, hard to trace precisely back to the data that generated it.

## Output

A synthesis document with: a list of touchpoints derived from the research, a feature list anchored to those touchpoints, and user stories (one per feature). Every item traceable to at least one source from [[Ingestion]].

## AI vs. designer in this phase

AI can accelerate clustering and the identification of recurring patterns at scale. The designer must validate: distinguishing meaningful patterns from noise, and identifying which contradiction in the data reveals a genuine user tension versus an artifact of how a question was phrased.

## Links

- [[Spec Driven Design]]
- [[Ingestion]]
- [[Specification]]
- [[Traceability in Spec Driven Design]]
