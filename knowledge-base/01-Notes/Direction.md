---
title: "Direction"
tags: [spec-driven-design, direction, moodboard, art-direction, method]
status: draft
source: "articles/05.md"
---

# Direction

## Summary

Direction is the fifth phase of [[Spec Driven Design]]: the moment when it is decided "what the product will be" at the level of visual language and functional logic. It is the phase closest to the designer's curatorial judgment. Spec Driven Design introduces nothing new here compared to traditional design practice — and that is exactly how it should be.

## The moodboard: unchanged starting point

The starting point is the familiar one: a moodboard built by collecting references — patterns, solutions, styles — that match the tone the product is meant to have. Recognizing an effective visual direction, choosing which references to keep and which to discard, remains a human judgment shaped by experience.

What changes is what happens *after* those references are collected.

## Annotating references: making the moodboard machine-readable

Every saved reference gains value once paired with a note: what specifically stands out about that image, what part of it should carry over into the product, or simply a description of what made that reference worth keeping. Annotating references is not tidiness for its own sake: it is what makes the moodboard readable later on by something other than a human eye.

A visual language model can read and interpret an image and return a textual description automatically. It still helps to pair that automatic description with personal observations, since a model describes what it sees — not necessarily why that particular detail caught the eye of the person who saved it.

## From moodboard to direction document

The selected, annotated references become the basis for a written direction document — often called `DESIGN.md` or `StyleGuide.md` — that puts style principles into writing:

- **Palette** — primary, secondary, surface, and state colors, with notes on intended use and emotional register
- **Typography** — typeface choices, scale relationships, hierarchy logic
- **Spacing and density** — how tight or open the interface should feel, and what that communicates
- **Interaction patterns** — how the product moves and responds: transitions, states, feedback
- **Tone** — the overall register of the interface

This document is not an illustrated moodboard for a presentation. It is a document meant to be read by a language model during later iterations — its job is to guide the agent in applying style and keeping the interface consistent across every screen.

At this point it can also help to bring in existing Design System or UI kit libraries — as already translated tokens, a CSS file, or markdown files — alongside the moodboard file.

## Output

The `DESIGN.md` or `StyleGuide.md` document: the direct input for [[Implementation]].

## The role of subjective judgment

Direction is the phase most resistant to full automation, and deliberately so. The choice of what a product should look and feel like is a curatorial decision — it involves taste, cultural context, an understanding of the audience, and a sense of what is appropriate for this specific product at this specific moment. These are not inputs AI can supply. They are the designer's contribution.

## Links

- [[Spec Driven Design]]
- [[Scaffolding]]
- [[Implementation]]
