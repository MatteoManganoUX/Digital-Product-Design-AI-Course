---
title: "Example prompt — Fill the tokens"
activity: example-prompt
source: "Course material — Lesson 09 · Implementation"
author: "Edoardo Torda — example material"
channel: course
method: prompt example
tags: [prompt, implementation, tokens, css-variables, design-md]
confidence: high
grade: tertiary
status: complete
related: [prompt-02-components.md, prompt-03-evaluate.md, ../lesson-08/prompt-03-design-md.md]
---

# Example prompt — Fill the tokens

The first step of the hands-on: DESIGN.md reaches the code for the first time — but only in one file. The greybox values in `styles/tokens.css` are replaced with the values the direction decided. No component changes yet. Everything that follows will read from this file.

## The prompt

```text
You are helping me implement the visual style of a course
prototype — a web app for one moment of the daily rail commute
in Milan. The structure is done; tonight only the style changes.

Read first:
- AGENTS.md — project structure and rules.
- DESIGN.md — the direction. It is the only source for style
  values.
- styles/tokens.css — the greybox tokens from the scaffold.

TASK — rewrite styles/tokens.css only.

1. Raw values. Add the values DESIGN.md defines, grouped by type:
   colours, font families, type scale, spacing scale, radius,
   durations and easing. Name them by what they are
   (--red-600, --space-4), not by where they are used.
2. Roles. Keep every existing token name from the greybox file
   and point it to a raw value (--color-delay: var(--red-600)).
   Components will use only these role tokens.
3. Missing roles. If DESIGN.md defines a role that has no token
   yet — e.g. a colour for "no estimate yet" — add it and mark
   it with the comment /* NEW */.
4. Gaps. Where DESIGN.md says "VALUE TO DECIDE" or gives no
   value, keep the grey value and add /* TO DECIDE — §n */
   with the section number.

RULES:
- Change styles/tokens.css only. No component, markup, logic or
  data file changes.
- Every value must come from DESIGN.md. No value from your own
  taste — not even a "sensible default".
- Next to each role token, a short comment naming the DESIGN.md
  section it comes from (/* §1 Palette */).
- Plain CSS custom properties on :root. No preprocessor, no
  framework.

FINALLY, report:
- A table: token | old value | new value | DESIGN.md section.
- Every NEW token and every TO DECIDE.
- Any rule in DESIGN.md you could not express as a token, and
  why.
```

## Why the prompt is shaped like this

- **One file, on purpose.** Tokens are the foundation. If they are right, every component that uses them starts right; if they are wrong, you fix them in one place. Styling a component before the tokens are filled means styling it twice.
- **Raw values and roles, kept apart.** `--red-600` says what a colour is; `--color-delay` says what it is for. Components use roles only, so changing which red means "delayed" is one line — not a search through nine files.
- **Keep the greybox names.** The scaffold's components already reference them. Renaming tokens tonight would mean touching every component — exactly what this step avoids.
- **"TO DECIDE" over invention.** A visible gap is better than a plausible value nobody chose. Some of these you will now fill by hand, looking at the screen — that's the fastest path.
- **A comment pointing to the section.** Traceability reaches the CSS: when a value is questioned in Refinement, the file says which rule it came from.
- **The table at the end.** You check the report first, then the screen. A change you didn't ask for shows up in the table before it shows up in the interface.

## The check

Open the prototype. Nothing should look styled yet beyond what the tokens already drive — but every colour, size and space should have changed in the right direction. Then search the components folder for `#` and `px`: every raw value you find is a place that will ignore your tokens. List them; the next prompt fixes them.

Commit before moving on: `Fill tokens.css from DESIGN.md (AI)`.

---

*Example material for Lesson 09 — Implementation. Adapt the token names, the sections and the folder names to your own project.*
