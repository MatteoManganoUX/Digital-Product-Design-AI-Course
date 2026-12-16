---
title: "Example prompt — Pressure-test the direction"
activity: example-prompt
source: "Course material — Lesson 08 · Direction"
author: "Edoardo Torda — example material"
channel: course
method: prompt example
tags: [prompt, direction, moodboard, selection, ai-thinking-tool]
confidence: high
grade: tertiary
status: complete
related: [prompt-01-annotate.md, prompt-03-design-md.md, ../lesson-06/prompt-01-specification.md]
---

# Example prompt — Pressure-test the direction

The third step of the hands-on: from twenty references to seven. The model is a thinking tool here — it groups, finds tensions, opens alternatives. It does not choose. The cut, and the sentence that names it, are yours.

## The prompt

```text
You are helping me select the direction for a course project on
redesigning one moment of the daily rail commute in Milan.

Input:
- direction/references/ — one annotated note per reference. The
  "what stands out / carries over / leave" sections are mine:
  treat them as the designer's intent.
- The brief's attributes: calm, reliable, clear.
- spec/ — the specification. The hardest states for the visual
  direction are: delayed, no estimate yet, cancelled, timetable
  not published.

TASK:

1. Clusters: group the references by the answers they give to
   density, hierarchy and register. Name each cluster in a few
   words. A reference can sit in one cluster only.
2. Tensions: list the pairs of references that contradict each
   other on the same question — and what the contradiction is.
3. Alternatives: describe three distinct directions the board
   could support — one conservative, one bold, one unexpected.
   For each: the references it keeps, the ones it drops, and what
   the product would lose by going that way.
4. Stress test: for each direction, how it handles the four hard
   states. Where would a "calm" direction hide a cancellation?
   Where would a "bold" one turn a two-minute delay into an alarm?

RULES:
- Do not recommend a direction. Do not rank them.
- Ground every claim in a reference note or a spec unit — cite
  the file name or the unit ID.
- Use my annotations as intent; use the descriptions as evidence.
  Where the two disagree, say so.
- No new references, no generated images.

FINALLY:
- For each direction, a one-sentence statement of what it is.
- The three questions you would ask me before I choose.
```

## Why the prompt is shaped like this

- **No recommendation, no ranking.** Left alone, a model returns the average of everything it has seen — a product that looks like every other. Forbidding the choice keeps it where it is useful: breadth, not taste.
- **Clusters by design question.** Grouping by density, hierarchy and register — not by "vibe" — makes the cut a decision you can explain, and gives step four its section headings.
- **Tensions are the payload.** Two references that pull in opposite directions are the clearest sign the selection is not finished. Better found now than in Implementation.
- **The spec's hardest states as the test.** A direction that only works on the happy path is a mood, not a direction. Delays, missing estimates and cancellations are where a commuting product's tone is actually decided.
- **"What would you lose."** Every direction is a trade. Seeing the cost of each makes the one you choose a position, not a preference.
- **Three questions back to you.** The model ends by handing the decision over — explicitly.

## The test

Make the cut without looking at the model's output again: six to eight references. Then write the one sentence that says what they share. If the sentence is one of the model's three statements word for word, read it again — is it yours? If you cannot write the sentence at all, the cut is not finished: go back to the tensions.

---

*Example material for Lesson 08 — Direction. Adapt the attributes and the hard states to your own brief and specification.*
