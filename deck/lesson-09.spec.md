# Lesson 09 — Implementation · Slide specification

> Source material: `lessons/06-implementation.md` (chapter), `knowledge-base/plan.md` session 9 (goal, principle, blocks), `knowledge-base/01-Notes/Implementation.md`, `knowledge-base/articles/05.md`, `knowledge-base/00-Inbox/Lesson-13-Enhancement-Plan.md` §3.6.
> Conventions: follows `deck/lesson-08.html` — same components, same rhythm, 27 slides, 1920×1080.
> Topics marked **[proposed]** are additions beyond the chapter and the plan — cut freely.

**Session:** Lesson 09 — Implementation · 3 hours
**Central principle (plan):** The direction document becomes valuable only when it is translated into consistent tokens, components and repeatable implementation decisions.
**Goal output (plan):** global design tokens; styled base components; a first styled screen; an evaluation against the direction document; a second corrective iteration; a record of manual changes and AI-generated changes.

**Structure — five theory blocks + one guided exercise, no break (per plan):**

1. From scaffold to interface — what changes after scaffolding: the visual layer only (30 min)
2. Prompting for implementation — tokens → base components → screens; a precise scope (30 min)
3. Component consistency — local correctness vs system consistency; CSS custom properties and tokens (30 min)
4. Prompt → evaluate → correct — compare with DESIGN.md; name the gap precisely (30 min)
5. Manual intervention — when editing the CSS is faster and more accurate than prompting (30 min)
6. **Hands-on** — tokens, base components, one screen, evaluate, correct, record (25 min)
7. Wrap-up and homework

**Plan blocks → slides:**
- Visual layer: colour, typography, spacing, density, motion → 04, 05, 06
- Work from global tokens to base components and screen composition → 07, 08
- Define precise scope → 09, 10
- Local correctness vs system consistency → 11, 12
- CSS custom properties and design tokens → 13, 14
- Compare output with the direction document; describe discrepancies precisely → 15, 16, 17, 18
- Same control as traditional design → 19
- When editing CSS directly is faster and more accurate → 20, 21, 22
- Record of manual and AI-generated changes → 23

**[proposed] additions:** states as part of the visual layer (06) · the "hands off" line and the change report in every prompt (09) · vague vs scoped prompt pair (10) · raw values vs role tokens; searching components for `#` and `px` (13) · where drift hides (14) · evaluating on three levels: rule, system, states (18) · "back to the doc" as a third path when the rule itself is wrong (22) · CHANGELOG.md with AI / by-hand marking; manual edits fed back into DESIGN.md (23).

**Running example:** the commute product carried since lesson 04 — `styles/tokens.css` from the scaffold, `<departure-board>`, `<delay-badge>`, the "cancelled" state, DESIGN.md §1 Palette, `--color-delay`, `--space-md`.

**Language:** plain, short sentences, as in the refined lesson 08. Technical terms (tokens, CSS custom property, hex, px, CHANGELOG) only where needed, always with a concrete example.

---

## 01 · COVER — `slide-cover`
`lesson="Lesson 09"` · `bottom-text="Implementation — Applying the style to the prototype, without losing control."`

## 02 · AGENDA — `slide-agenda` · title "Tonight."
1. `30 min` **From scaffold to interface** — What changes now — and what stays exactly as it is
2. `30 min` **Prompting for implementation** — Tokens first, then components, then screens
3. `30 min` **Component consistency** — Right on its own, wrong next to the others
4. `30 min` **Prompt → evaluate → correct** — Compare with DESIGN.md and name what is off
5. `30 min` **Manual intervention** — When editing the CSS is faster than prompting
6. `25 min` **Hands-on** — Tokens, base components, one styled screen
7. `5 min` **Wrap-up** — What a good result looks like, homework

## 03 · THE PRINCIPLE — `slide-statement` · source "Central principle"
> *(light)* DESIGN.md is only useful once it becomes
> **consistent tokens, components and decisions you can repeat.**

## BLOCK 01 — FROM SCAFFOLD TO INTERFACE
## 04 · SECTION — dark · "Where you *are.*"
Scaffold (works, grey) + DESIGN.md (how it should look). Tonight they meet, one step at a time.
## 05 · SAME STRUCTURE. NEW SURFACE. — `slide-split`
What stays · What changes · Where it lands · The inputs · Tonight's output.
## 06 · WHAT THE STYLE TOUCHES — `slide-list` 2 cols
Colour · Typography · Spacing · Density · Motion · States **[proposed]**.

## BLOCK 02 — PROMPTING FOR IMPLEMENTATION
## 07 · SECTION — light · "From the inside *out.*"
## 08 · THE ORDER OF WORK — `slide-flow`
Tokens → Components → Screens → Check.
## 09 · A PROMPT WITH A CLEAR SCOPE — `slide-split`
The rule · The files · The properties · Hands off **[proposed]** · The report **[proposed]**.
## 10 · ONE PROMPT, TWO WAYS — `slide-split` **[proposed]**
Vague · Scoped · Next · Why.

## BLOCK 03 — COMPONENT CONSISTENCY
## 11 · SECTION — dark · "Right alone, *wrong together.*"
## 12 · CORRECT HERE, CONSISTENT EVERYWHERE — `slide-split`
Local · System · Why · Your role · The tool.
## 13 · TOKENS: ONE NAME, ONE VALUE — `slide-split`
What · How · Two layers **[proposed]** · The payoff · The check **[proposed]**.
## 14 · WHERE THE DIFFERENCES HIDE — `slide-list` 2 cols **[proposed]**
Colour shades · Corner radius · Spacing · Font sizes · States · Motion.

## BLOCK 04 — PROMPT → EVALUATE → CORRECT
## 15 · SECTION — light · "Prompt, evaluate, *correct.*"
## 16 · ONE CYCLE, REPEATED — `slide-flow`
Prompt → Evaluate → Name → Correct.
## 17 · NAME THE GAP PRECISELY — `slide-split`
Vague · Where · What · Expected · Why it works.
## 18 · EVALUATE ON THREE LEVELS — `slide-3col` dark **[proposed]**
The rule / Against DESIGN.md · The others / Against the system · The states / Against the spec.
## 19 · STATEMENT — source "The goal of Implementation"
> *(light)* In Figma you controlled every pixel. Working with an agent shouldn't mean accepting less.
> **The goal is the same: the result you had in mind.**

## BLOCK 05 — MANUAL INTERVENTION
## 20 · SECTION — dark · "Sometimes, *just type it.*"
## 21 · AI OR BY HAND: THREE QUESTIONS — `slide-split`
One value? · Faster? · Side effects? · Use a prompt · The bonus.
## 22 · THREE CASES, THREE PATHS — `slide-3col`
By hand / One value · By prompt / A pattern · Back to the doc / The rule is wrong **[proposed]**.
## 23 · KEEP A RECORD — `slide-split`
What · Who · Why it matters **[proposed]** · Back to DESIGN.md **[proposed]** · Commits.

## BLOCK 06 — HANDS-ON
## 24 · HANDS-ON — `slide-burst`
## 25 · IMPLEMENTATION, STEP BY STEP — `slide-list`
Tokens (5 min) · Components (7 min) · Screen (5 min) · Evaluate and correct (5 min) · Record (3 min).

## WRAP-UP
## 26 · WHAT GOOD LOOKS LIKE TONIGHT — `slide-3col`
Tokens / One source · Components / Consistent · Record / Traceable.
## 27 · CLOSING — `slide-closing`
Homework A style the whole prototype through tokens · B evaluate on three levels + second iteration + list of open issues · C complete the CHANGELOG, update DESIGN.md; next lesson Refinement, .

---

*Specification for Lesson 09 — Implementation. Full slide copy lives in `deck/lesson-09.html`.*
