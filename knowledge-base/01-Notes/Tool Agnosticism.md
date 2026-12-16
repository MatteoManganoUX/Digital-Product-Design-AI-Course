---
title: "Tool Agnosticism"
tags: [spec-driven-design, tools, method, principle]
status: draft
source: "articles/02.md"
---

# Tool Agnosticism

## Summary

[[Spec Driven Design]] is not tied to a tool, a model, or a specific platform. It is deliberately agnostic with respect to the technology that carries it out. This is not a minor detail, but a necessary condition for the method to make sense as a method at all.

## Details

The most useful parallel is Atomic Design. When Brad Frost proposed it, he was not describing a way of using Sketch or a particular plugin: he was describing a way of thinking about interface composition, applicable with whatever tool happened to be available at the time. Atomic Design survived the shift from Sketch to Figma for exactly that reason: it describes a way of thinking, not an interaction with a piece of software.

In generative AI, this distinction is even more urgent, because the speed at which tools change has no real precedent in the history of digital design. A language model that today represents the state of the art for a certain task can be surpassed within a few weeks. Building a method that structurally depends on one of these tools means building something with an expiration date already written in at the moment of publication.

For this reason, every phase of the process is described starting from **what must happen at that moment** — what input goes in and what output must come out — not from which specific tool is required to make it happen.

## Agnostic does not mean indifferent

The agnosticism of Spec Driven Design concerns *which* specific tool to choose, not *which type* of capability a given phase requires. Some phases benefit from models capable of handling large amounts of unstructured text; others benefit from tools built specifically to generate and manipulate code or visual assets consistently. The freedom to choose a tool does not remove the responsibility of choosing well.

## Implication: tools can be built from scratch

See [[Building Custom Design Tools]].

## Links

- [[Spec Driven Design]]
- [[Building Custom Design Tools]]
