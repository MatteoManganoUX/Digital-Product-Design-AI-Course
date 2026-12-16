---
title: "Example prompt — Annotate the moodboard"
activity: example-prompt
source: "Course material — Lesson 08 · Direction"
author: "Edoardo Torda — example material"
channel: course
method: prompt example
tags: [prompt, direction, moodboard, annotation, visual-model]
confidence: high
grade: tertiary
status: complete
related: [prompt-02-pressure-test.md, prompt-03-design-md.md, ../lesson-07/prompt-01-map.md]
---

# Example prompt — Annotate the moodboard

The second step of the hands-on: the board becomes readable by something other than your eye. The visual model describes what it sees; you write why you kept it. Run it in batches of five or six images — the descriptions stay sharper and the credits last longer.

## The prompt

```text
You are helping me annotate the moodboard for a course project on
redesigning one moment of the daily rail commute in Milan. The
product shows live departures and disruptions to commuters who
are in a hurry and often under stress.

Input: the images attached, each with its file name and — where I
have it — the source and one line on why I saved it.

TASK — for each image, write one markdown note in
direction/references/, named after the image file:

1. Source: link, product or place, date — as I gave it. If I gave
   none, write "SOURCE MISSING".
2. Description: what is visibly there — layout, colour (with
   approximate hex values), typography (family class, weight,
   case, size relationships), density, use of space, any motion
   or state the image implies. Describe; do not judge.
3. Answers: which design question the image speaks to — density,
   hierarchy, register — and what its answer is, in one line each.
4. What stands out / What carries over / What to leave: leave
   these three headings EMPTY, with a placeholder
   "— to be written by the designer —".

RULES:
- Describe only what is in the image. No guesses about brand,
  intent or audience unless they are written in the image.
- One note per image. Same headings, same order, every time.
- Plain markdown, no tables, no emoji.
- If two images look like the same reference, say so — do not
  merge them.

FINALLY:
- A list of the notes created.
- The images where the description was hard — low resolution,
  ambiguous content — so I check them first.
```

## Why the prompt is shaped like this

- **Describe, do not judge.** A model describes what it sees, not why a detail caught your eye. Asking it only for description keeps the two layers apart — and keeps its taste out of your board.
- **Your three headings stay empty.** "What stands out", "what carries over", "what to leave" are where your judgement gets preserved. The placeholder makes the gap visible: a note without them is not finished.
- **Answers before opinions.** Tying each image to density, hierarchy or register turns a pretty picture into an answer to a design question — which is what the selection in step three will be judged on.
- **Hex values and type classes.** Approximate, but concrete: they are the raw material DESIGN.md will turn into decisions.
- **One note per image, same structure.** The board becomes a folder a model can read later, without the images — that is what "machine-readable" means.

## The test

Open three notes at random and cover the image: can you picture it from the description alone? Then check your three headings — every note must have them filled before step three. A note where "what carries over" is still empty is a reference you saved without a reason; either find the reason or cut it.

---

*Example material for Lesson 08 — Direction. Adapt the product description and the folder name to your own project.*
