---
title: "Refinement"
tags: [spec-driven-design, refinement, figma, mcp, method]
status: draft
source: "articles/05.md"
---

# Refinement

## Summary

Refinement is the seventh phase of [[Spec Driven Design]]: the visual refinement work that brings the prototype from the rough output of a first automatic iteration to the final result the designer had in mind. It is the most "traditional" work in the process, where the designer takes direct control again.

## Why manual refinement is still necessary

[[Implementation]] brings the prototype close to the direction. Refinement is what gets it all the way there. The gap between "close" and "there" is where the most characteristically human design work happens: reading a spacing as slightly too tight, noticing that two elements compete visually in a way that neither the spec nor the direction document had anticipated, feeling that a color that was correct in isolation loses its quality in context. These judgments are not articulable in advance — they emerge from looking at the thing.

## The three paths

### Path 1: Continued conversation with the agent

The prototype keeps getting refined through prompts, describing precisely what is wrong and what should replace it. This path works well, but its effectiveness is tied directly to one specific skill: being able to put into words what is wrong. Anyone who can pinpoint exactly why a spacing feels off or why a color does not work in context gets fast results. Anyone who struggles to translate a visual judgment they can feel but cannot yet argue for may find a real limit here.

### Path 2: Figma + MCP

What was built on the code side gets imported into a Figma file, with every layer editable as if it had been drawn there from the start. From that point on, the work proceeds with the traditional tools of design: moving, aligning, adjusting every detail with the precision a designer is used to. Through the MCP protocol, changes made in Figma flow back to update the corresponding components in the code prototype, closing the loop between the two representations.

This is the path that makes the most of the skills designers have already built.

### Path 3: Direct code editing

Intervening directly on the code when needed. Editing a CSS file is, in truth, something within reach even of someone who has never written a line of code — and it is at the same time cheaper (no credits, no tokens consumed) and more precise than either of the other paths. It is also, gradually, the way to consolidate that missing link in the chain that for years has been called [[Full-Stack Designer in the AI Era]]: not as an abstract aspiration, but as competence accumulated one small intervention at a time.

## When refinement becomes redesign

There is a moment in Refinement where a correction that seemed minor reveals a deeper structural problem: the layout needs to change, not just the spacing; the component needs to be reconceived, not just adjusted. The signal is a correction that keeps being undone: fixing one thing breaks another, and fixing that breaks the first again. When this pattern appears, stop and ask whether the issue is cosmetic or structural. If structural, go back to [[Specification]] and treat it as a validation failure.

## Output

The refined visual artifact: micro-details, spacing, and perceptual consistency in place. Ready for the Consolidation phase.

## Links

- [[Spec Driven Design]]
- [[Implementation]]
- [[Full-Stack Designer in the AI Era]]
- [[Web Components Analogy with Figma]]
- [[Specification]]
