---
title: "Scaffolding"
tags: [spec-driven-design, scaffolding, code, structure, method]
status: draft
source: "articles/04.md"
---

# Scaffolding

## Summary

Scaffolding is the fourth phase of [[Spec Driven Design]]: the prototype setup — the temporary technical structure on which the product will grow. Like scaffolding in construction, it is not the final product: it is what makes building it possible.

## The real cost of project structure

The most common mistake when starting to generate code with an agent is cramming everything into a single file: one `index.html` containing markup, stylesheets, and JavaScript logic all mixed together. The cost shows up on three levels:

- **Time** — any change, however minimal, forces the model to read the entire file.
- **Precision** — irrelevant context gets mixed in with what is actually relevant, degrading output quality.
- **Economic cost** — every token read and generated has a price. A poorly structured project makes every operation more expensive than it needs to be.

## How to structure a project

**First level:** separate markup, style, and logic into distinct files — the classic separation between HTML, CSS, and JavaScript. This alone significantly reduces the irrelevant text the model has to process for every change.

**Second level (more effective):** organize the project around **[[Web Components Analogy with Figma|web components]]** — self-contained units that encapsulate markup, style, and behavior for a single part of the interface, isolated from the rest and reusable wherever needed. A request to modify a single interface element requires the model to read only the component representing it, not the entire page.

## Coordinating with development — without letting it steer

It is good practice to check with whoever will handle the actual development of the product for organizational conventions that could be reused later at the production stage. But this exchange must never shift the goal of this phase. Scaffolding exists to verify UX and UI — not to anticipate technical architecture decisions that belong to a different moment in the process.

## Special case: mobile projects

Building Scaffolding with native mobile languages (Swift, Kotlin) is possible but brings complexity that rarely pays off at this stage. The more efficient choice is to simulate the mobile environment while continuing to use web languages, accompanied by a dedicated instructions file that states the environment characteristics explicitly: reference screen dimensions, touch gesture behavior, platform-specific navigation conventions.

## Output

A structurally solid prototype that implements the functional logic defined in [[Specification]], organized in reusable components, ready to receive style in the [[Direction]] and [[Implementation]] phases.

## Tools

v0, Bolt, Lovable, Cursor, Windsurf, Figma Make — each with different characteristics of control and speed. The method is [[Tool Agnosticism|agnostic]], but the choice of tool still matters.

## Links

- [[Spec Driven Design]]
- [[Specification]]
- [[Web Components Analogy with Figma]]
- [[Direction]]
- [[Tool Agnosticism]]
