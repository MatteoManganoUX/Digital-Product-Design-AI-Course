# Lesson 12 — User test · Slide specification

> Source material: `lessons/09-validation.md` (chapter), `knowledge-base/plan.md` session 12 (goal, principle, blocks), `knowledge-base/01-Notes/Refinement.md` (previous phase), `knowledge-base/01-Notes/Specification.md` (the spec used as checklist).
> Conventions: follows `deck/lesson-09.html` — same components, same rhythm, 1920×1080.
> Topics marked **[proposed]** are additions beyond the chapter and the plan — cut freely.

**Session:** Lesson 12 — User test · 3 hours
**Central principle:** A test is only worth running if its findings travel all the way back into the product — script, evidence, report, backlog, fix, re-check — each step written down and traceable to the spec.
**Goal output:** a test script grounded in the real code; one recorded and transcribed peer session; one AI-agent run of the same script; a test report linked to screens/components and spec sections; a prioritised fix backlog; at least one fix applied and re-checked.

**Structure — 3 theory/demo blocks + 3 practice blocks, no break.** This departs from the usual "five theory + one exercise" because the workflow is sequential and has to be *done* to be learned.

| Time | Type | Block |
|---|---|---|
| 30 min | Theory | 1. Test basics and the remote setup |
| 30 min | Theory + practice | 2. A script that knows the code |
| 45 min | Practice | 3. Run the test (peer session + AI agent) |
| 30 min | Theory + practice | 4. From transcript to report |
| 30 min | Practice | 5. Backlog and fixes |
| 15 min | — | 6. Wrap-up and homework |

**Remote setup (the constraint):** all students are online, so the tester cannot sit at the builder's machine. Chosen route: **students send a zip of the static build, the teacher hosts it** on the course web space, one folder per student (`/test/<surname-name>/`). Both the peer tester and the AI agent open the same URL on their own device; the tester shares screen + voice in a recorded, transcribed call. Zip rules: build output only, `index.html` at the root, relative paths, no `.env`/keys, no backend. Fallbacks: students deploy themselves (Vercel/Netlify/GitHub Pages) or tunnel (ngrok/Cloudflare).

**Running example:** the commute product — script task "find out whether the 08:12 train is delayed", `<departure-board>`, `<delay-badge>`, the "cancelled" state, spec section on delay states.

---

## 01 · COVER — `slide-cover`
`lesson="Lesson 12"` · `bottom-text="User test — Run it, record it, learn from it, fix it."`

## 02 · AGENDA — `slide-agenda` · "Tonight."
Six rows from the table above + next lesson (Release and final presentations).

## 03 · THE PRINCIPLE — `slide-statement`
> A test is not finished when the session ends.
> **It is finished when the fix is checked.**

## BLOCK 01 — TEST BASICS AND THE REMOTE SETUP
## 04 · SECTION — dark · "Two kinds of *checking.*"
## 05 · SPEC CHECK OR USER TEST — `slide-split`
Does it do what we wrote? · Can a person use it? · When each · Tonight we do both.
## 06 · THE FIVE DECISIONS — `slide-list` 2 cols
Goal · Tasks (3–5) · Users (3–5; tonight: one peer + one agent) · Timing (about 12 min each) · What we record.
## 07 · WHAT MAKES A GOOD TASK — `slide-split`
A scenario, not an instruction · One success criterion · No hints in the wording · Think aloud · Moderator stays quiet.
## 08 · TESTING WHEN EVERYONE IS ONLINE — `slide-flow` **[proposed]**
Deploy → share link → tester shares screen → record + transcribe. Fallbacks listed.
## 09 · ROLES AND CONSENT — `slide-3col` **[proposed]**
Moderator · Tester · Observer/AI. A line on recording a peer's voice and screen: ask first, delete after.

## BLOCK 02 — A SCRIPT THAT KNOWS THE CODE
## 10 · SECTION — light · "Let the AI *read the app.*"
## 11 · WHAT THE AI NEEDS — `slide-split`
The repo · The spec · DESIGN.md · The goal · The users.
## 12 · ANATOMY OF A SCRIPT — `slide-split`
Intro text · Tasks · Expected path (real screens and components) · Success criteria · Observer notes · Follow-up questions.
## 13 · ONE PROMPT, TWO WAYS — `slide-split`
"Write a test script" vs. a scoped prompt naming spec sections, screens, states and what to leave out.
## 14 · REVIEW IT BY HAND — `slide-list` **[proposed]**
Does the task leak the answer? · Is the path real? · Is every state of the spec covered? · Can it be done in 12 min?

## BLOCK 03 — RUN THE TEST (practice)
## 15 · SECTION — dark · "Now *run it.*"
## 16 · THE SESSION, STEP BY STEP — `slide-list`
Pairs, roles, start recording · Round 1 (12 min) · Swap · Round 2 (12 min) · or: agent run of the same script (parallel for the observer). Stop at the end of the block, export the transcript.
## 17 · WHAT TO CAPTURE — `slide-3col`
Recording + transcript · Agent trace (steps, screenshots, errors) · Moderator's notes with timestamps.
## 18 · HUMAN VS AGENT — `slide-split` **[proposed]**
Agent finds broken paths, dead ends, console errors. Human finds confusion, wording, hesitation. Compare both.

## BLOCK 04 — FROM TRANSCRIPT TO REPORT
## 19 · SECTION — light · "Evidence in, *findings out.*"
## 20 · WHAT GOES INTO THE MODEL — `slide-flow`
Transcript + agent trace + spec + the code → report.
## 21 · A FINDING THAT CAN BE ACTED ON — `slide-split`
What happened · Evidence (quote + timestamp) · Where (file / component / spec section) · Severity · Structural or surface.
## 22 · CHECK THE REPORT — `slide-list` **[proposed]**
Every finding has a quote · No invented problems · Contradictions between human and agent flagged.

## BLOCK 05 — BACKLOG AND FIXES (practice)
## 23 · SECTION — dark · "From finding to *fix.*"
## 24 · THE BACKLOG — `slide-split`
This cycle vs. later · One ticket per finding, linked to the spec · Order by severity × effort.
## 25 · FIX AND RE-CHECK — `slide-flow`
Pick top 1–2 → AI applies on a branch → review the diff → re-run the agent script → record in CHANGELOG.

## WRAP-UP
## 26 · WHAT GOOD LOOKS LIKE TONIGHT — `slide-3col`
Script / Grounded in the code · Report / Evidence, not opinion · Fix / Checked, not assumed.
## 27 · CLOSING — `slide-closing`
Homework A finish the fixes and re-run the agent script · B run one more human session with a different tester · C update the spec with what the test taught you; next: Release and final presentations, .

---

## Examples to ship (`wiki/examples/lesson-12/`) **[proposed]**
- `prompt-01-script.md` — write the test script from repo + spec.
- `prompt-02-agent-run.md` — run the script with a browser agent; log every step.
- `prompt-03-report.md` — transcript + trace + code → report with evidence and locations.
- `prompt-04-backlog-fix.md` — triage to backlog, then apply one fix and re-run.


*Specification for Lesson 12 — User test. Full slide copy in `deck/lesson-12.html`.*
