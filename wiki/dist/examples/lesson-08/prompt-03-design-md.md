---
title: "Example prompt — Draft DESIGN.md"
activity: example-prompt
source: "Course material — Lesson 08 · Direction"
author: "Edoardo Torda — example material"
channel: course
method: prompt example
tags: [prompt, direction, design-md, style-guide, tokens]
confidence: high
grade: tertiary
status: complete
related: [prompt-01-annotate.md, prompt-02-pressure-test.md, ../lesson-07/prompt-02-scaffold.md]
---

# Example prompt — Draft DESIGN.md

The fourth step of the hands-on: the selection becomes a document a model can apply. DESIGN.md is not a presentation of the board — it is the single source of truth for every style decision from next week on. Its reader is the agent; its author is you.

## The prompt

```text
You are helping me draft DESIGN.md for a course project on
redesigning one moment of the daily rail commute in Milan.

Input:
- direction/selection.md — the 6–8 references I kept, and the
  sentence that names what they share. This is the direction.
- direction/references/ — the annotated notes for those
  references. Ignore notes not listed in selection.md.
- styles/tokens.css — the greybox tokens from the scaffold.
- [optional] design-system/ — the existing UI kit of the transit
  operator, as tokens, CSS or markdown.

TASK — write DESIGN.md at the root, with these sections in this
order:

0. Direction — my sentence from selection.md, unchanged, then
   three to five principles that follow from it.
1. Palette — primary, secondary, surface, state colours
   (on time, delayed, cancelled, no data). For each: value, role,
   where it may and may not appear, emotional register.
2. Typography — typefaces, scale (as steps), hierarchy logic.
3. Spacing and density — spacing scale, how tight or open each
   kind of screen is, and what that communicates.
4. Interaction — transitions, state changes, feedback: what moves,
   how fast, and what never moves.
5. Tone — the register, including the voice of the copy in error
   and disruption states.
6. References — the selected references, one line each, linking
   their notes.

For every rule:
- Write a decision, not an adjective. "One accent colour, reserved
  for disruptions" — not "clean and modern".
- Name the reference note or the brief attribute it comes from.
- Give a value when the references support one; otherwise write
  "VALUE TO DECIDE".
End each section with one Do and one Don't.

RULES:
- Every rule must trace to selection.md, a reference note, or the
  design system. No rule from your own taste.
- Where the design system and my direction disagree, the
  direction wins — list the conflict at the end.
- Map each value to the token in tokens.css it will replace; do
  not edit tokens.css.
- Plain markdown. No images.

FINALLY:
- The rules with no source — there should be none; if there are,
  list them.
- Every "VALUE TO DECIDE".
- The conflicts with the design system.
- One line to add to AGENTS.md so the model reads DESIGN.md
  before any style change.
```

## Why the prompt is shaped like this

- **Your sentence, unchanged.** The direction is a design position, not a summary the model writes for you. It opens the document because everything below it must follow from it.
- **Decisions, not adjectives.** "Clean, modern, friendly" can be applied in a thousand ways — so a model will pick one at random every time. A decision can be applied, and checked.
- **A source behind every rule.** Traceability reaches the style: when a colour gets questioned in Refinement, the rule says which reference it came from. A rule with no source is the model's taste sneaking in.
- **"VALUE TO DECIDE" over invention.** A visible gap is better than a plausible number nobody chose. You fill it — or Implementation shows you what it should be.
- **Do and Don't.** Models follow examples better than descriptions; one pair per section does more than another paragraph.
- **The direction wins over the kit.** An existing design system is material, not direction. Listing the conflicts makes the trade-off explicit instead of silently resolved.
- **Mapped to tokens, not applied.** Tonight decides; next week applies. The mapping makes Implementation's first step mechanical.

## The test

The cold read: give DESIGN.md — and nothing else — to someone who has never seen your board, or to a fresh model session, and ask them to describe the product: its colours, its density, how it behaves when a train is cancelled. Compare with what you intended. Every difference is a rule that is still an adjective; rewrite it as a decision.

---

*Example material for Lesson 08 — Direction. Adapt the sections' content, the state colours and the folder names to your own project.*
