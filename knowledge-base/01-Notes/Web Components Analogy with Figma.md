---
title: "Web Components Analogy with Figma"
tags: [scaffolding, web-components, figma, design, code]
status: draft
source: "articles/04.md"
---

# Web Components Analogy with Figma

## Summary

Web components are a particularly natural approach for anyone coming from design, not only for a technical reason: they reproduce in code exactly the same concept of component that anyone who works with Figma already knows.

## Details

A Figma component is a self-contained, reusable unit that, when modified, automatically updates every instance using it. A web component does exactly this — in code rather than on a design board.

For a designer, this means being able to reason about project structure using the same mental model already developed elsewhere, without having to build a completely new one from scratch.

### Direct parallel

| Figma | Code |
|-------|------|
| Master component | Web component definition |
| Instance | Component usage in the page |
| Instance override | Component props / attributes |
| Auto-layout | CSS grid / flexbox inside the component |

## Relevance for Scaffolding

In the context of [[Scaffolding]], organizing the project around web components means:

- A request to modify a single interface element requires the model to read only the component representing it, not the entire page.
- The benefits in terms of time, precision, and economic cost per operation are significant compared to a monolithic structure.
- A designer coming from Figma immediately recognizes the pattern, reducing the learning curve of code structure.

## Relevance for Refinement

In [[Refinement]], working with isolated components makes direct manual code intervention more precise: one knows exactly which file to edit, and the change has no unexpected side effects on other components.

## Links

- [[Scaffolding]]
- [[Refinement]]
- [[Full-Stack Designer in the AI Era]]
