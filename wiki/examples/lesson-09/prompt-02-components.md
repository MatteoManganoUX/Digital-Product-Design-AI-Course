---
title: "Example prompt — Style components and a screen"
activity: example-prompt
source: "Course material — Lesson 09 · Implementation"
author: "Edoardo Torda — example material"
channel: course
method: prompt example
tags: [prompt, implementation, components, consistency, scope]
confidence: high
grade: tertiary
status: complete
related: [prompt-01-tokens.md, prompt-03-evaluate.md, ../lesson-07/prompt-02-scaffold.md]
---

# Example prompt — Style components and a screen

The second and third steps of the hands-on: with the tokens in place, the style reaches the base components — a few at a time — and then one complete screen. The prompt is written twice on purpose: once per component, once per screen. Small scope, one check after each.

## Prompt A — one base component

```text
Context: AGENTS.md, DESIGN.md, styles/tokens.css (filled in the
previous step — treat it as read-only).

TASK — style components/delay-badge only.

Apply these sections of DESIGN.md:
- §1 Palette — status colours (on time, delayed, cancelled,
  no estimate yet).
- §2 Typography — the label size.
- §3 Spacing and density — inner padding.
- §4 Interaction — how the badge changes when the status changes.

Style every state the mock data contains, not only "delayed".

RULES:
- Use only role tokens from tokens.css: var(--color-delay),
  var(--space-2). No hex codes, no px values, no new colours.
- If a value you need has no token, STOP and tell me which one —
  do not invent it and do not edit tokens.css.
- Change only the CSS of this component. Markup, logic and data
  stay exactly as they are.
- Match the components already styled: same radius, same
  spacing steps, same type scale.

REPORT:
- Every token used, and for which property.
- Every state you styled.
- Anything in DESIGN.md that was unclear for this component.
```

Run it once per base component — `<delay-badge>`, the list row, the primary button — and check each one before the next.

## Prompt B — one screen

```text
Context: AGENTS.md, DESIGN.md, styles/tokens.css, and the base
components already styled (read-only).

TASK — compose the departures screen.

Apply DESIGN.md:
- §0 Direction — the principle about the next train being the
  first thing you read.
- §2 Typography — hierarchy on this screen.
- §3 Spacing and density — how tight or open this screen is.

Change only the screen's own layout CSS: order, spacing between
components, alignment, white space. Do not restyle the
components themselves — if one looks wrong in context, tell me
instead of fixing it here.

RULES:
- Tokens only. No raw values.
- Markup changes only if the layout cannot be done without
  them — ask first, and say why.
- Check the screen in every state in the mock data: normal,
  delayed, cancelled, empty, no data.

REPORT:
- What you changed, file by file.
- Which states look different from the others, and how.
- Any component that looks wrong in context, and what you would
  change — without changing it.
```

## Why the prompts are shaped like this

- **One component per prompt.** A prompt that styles everything at once gives you a hundred changes to check and no way to tell which one broke what. One component is one check — and one commit you can undo.
- **Section numbers, not "the style".** "Apply DESIGN.md" invites the model to interpret the whole document. "Apply §1 and §3" tells it exactly which rules matter here.
- **Tokens only, and STOP when one is missing.** A model that can't find a token will invent a value that looks right. That value is the drift you will chase for a week. Stopping makes the gap visible; you decide whether it becomes a token.
- **"Match the components already styled."** The model sees one component; you see the system. Saying it in the prompt doesn't replace your check — but it reduces what you'll find.
- **Every state.** The cancelled train is the screen that matters most and the one least likely to be styled. The mock data from Scaffolding makes it reachable; the prompt makes it required.
- **The screen doesn't fix components.** If the badge looks wrong on the screen, the fix belongs in the badge — or in DESIGN.md. Fixing it in the screen's CSS creates a second badge style nobody decided.

## The check

For each component: compare it with DESIGN.md rule by rule, then put it next to the others — same red, same radius, same spacing steps? For the screen: switch through every state in the mock data. Write each gap down in the form *where — what it is — what it should be — which rule*. That list is the input for the next step.

Commit after each component and after the screen: `Style delay-badge — §1, §3 (AI)`.

---

*Example material for Lesson 09 — Implementation. Adapt the components, the screen and the section numbers to your own project.*
