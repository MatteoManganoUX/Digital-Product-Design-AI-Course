---
title: "Implementation"
tags: [spec-driven-design, implementation, style, ai, method]
status: draft
source: "articles/05.md"
---

# Implementation

## Summary

Implementation is the sixth phase of [[Spec Driven Design]]: the [[Direction]] defined in the previous phase is translated into a real, working interface — code, components, style applied systematically.

## The fundamental cycle

With style codified in the `DESIGN.md` document, the agent can run new iterations that gradually bring the prototype closer to the intended result. The word *gradually* matters: interpreting a style file written in natural language involves a margin of error, and it is not unusual for a first iteration to land close to the intended direction without hitting it exactly.

This margin should not be treated as a flaw in the method, but managed with the same goal that guides every earlier phase: keeping the same level of control over the result that traditional design always guaranteed, not less. A designer used to building every pixel by hand in Figma has always had full control over the final result; moving to a process that involves an agent should not mean accepting an approximate outcome in exchange for speed.

The operational cycle is: **prompt → evaluate against the direction document → identify what is off → next prompt with a more specific correction.**

## Recommended order of work

Work outward from the most foundational elements:

1. **Global tokens and variables** — colors, type scale, spacing units. Every subsequent component inherits them.
2. **Base components** — buttons, inputs, cards, recurring elements.
3. **Screen-level composition** — layout, density, visual hierarchy.

This order ensures every change builds on a consistent foundation, instead of applying the same style in slightly different ways across different components.

## When to intervene manually

There are moments when a specific correction is faster and more accurate to make directly — editing a CSS variable, adjusting a spacing value — than to describe in a prompt, wait for regeneration, and evaluate again. Recognizing these moments is a skill. The decision is not ideological (AI vs. manual) but practical: which path reaches the right result most efficiently, with the least risk of introducing new inconsistencies elsewhere.

## Output

The implemented interface: the prototype with style applied, ready for the [[Refinement]] phase where micro-details and perceptual consistency are refined.

## Links

- [[Spec Driven Design]]
- [[Direction]]
- [[Refinement]]
- [[Tool Agnosticism]]
