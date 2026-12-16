# Lesson 13 — Release and Final Presentation · Slide specification

> Source material: `knowledge-base/plan.md` session 13 (goal, principle, handoff topics), Alberto's brief for the day (AI finds, own project, retrospective, pitches), the lesson 01 knowledge-scale board (newbie → intermediate → expert → nerd).
> Conventions: follows `deck/lesson-12.html` — same components, same rhythm, 1920×1080.

**Session:** Lesson 13 — Release and Final Presentation · 6 hours (3h, 3h)
**Central principle:** Release is not a handover at the end of design; it is the beginning of an ongoing collaboration and learning cycle.
**Goal output:** every student pitches the project and receives feedback; the class reflects on the course against where they started; everyone leaves with a short handoff checklist for their own prototype.

## Structure

### Morning — 3h

| Min | Type | Block |
|---|---|---|
| 15 | — | 1. Opening: the day, the pitch format, the running order, the feedback criteria |
| 50 | Talk | 2. What's new in AI: seven finds, about 6 min each, Q&A at the end |
| 15 | Talk | 3. Build your own tools: a case study |
| 10 | — | Break |
| 30 | Theory | 4. Handoff, in short |
| 50 | Group activity | 5. Retrospective: from day one to today |
| 10 | — | 6. Pitch prep: test the projector, confirm the order |

### Afternoon — 3h

| Min | Type | Block |
|---|---|---|
| 5 | — | 7. Welcome back, order on screen, the timer rule |
| 81 | Pitches | 8. Pitches, first half — 5 min pitch + 4 min feedback each |
| 7 | — | Break |
| 81 | Pitches | 9. Pitches, second half — 5 min pitch + 4 min feedback each |
| 6 | — | 10. Closing |

**Timing rule:** 9 min per student: with 18 students that is 162 min. There is no changeover time in the budget: the next presenter connects to the projector while the feedback on the previous one ends. A visible timer, a hard stop at 5:00, feedback cut at 4:00.

---

## 01 · COVER — `slide-cover`
`lesson="Lesson 13"` · `bottom-text="Release — The end of the course, the start of the product."`

## 02 · AGENDA — `slide-agenda` · "Today."
Morning: Opening · What's new in AI · My current project · Handoff, in short · Looking back · Pitch prep. Afternoon: Final presentations · Closing.

## 03 · THE PRINCIPLE — `slide-statement`
> Release is not the end of design.
> **It is the start of the next cycle.**

## 04 · HOW THE PITCHES WORK — `slide-list` 2 cols
5 minutes, hard stop · 4 minutes of feedback · Running order on screen · The next presenter gets ready during feedback · Show the prototype live, not screenshots · Feedback from the teachers.

---

## BLOCK 02 — WHAT'S NEW IN AI
## 05 · SECTION — dark · "Seven things *worth a look.*"

One slide per tool — `slide-split`: left, what it is; right, three facts and why it matters to a designer. Link at the bottom, opening in a new tab.

## 06 · RUST BLENDER MCP
**What it is:** an MCP server that lets an AI agent, such as Claude Code, drive Blender. The agent models, applies materials, unwraps UVs, renders and exports through 21 typed tools, and it can see the viewport.
**Facts:** open source (Apache-2.0), not affiliated with the Blender Foundation · Windows, macOS, Linux, Blender 4.2+ · install with npm or cargo.
**Why it matters:** a professional 3D tool operated by an agent through structured actions you can preview and undo. The same pattern we used with Figma, applied to 3D.
`github.com/EL4CTEO/rust-blender-mcp`

## 07 · LLMRUN
**What it is:** a website that answers "can my computer run this AI model?". It detects your GPU or Mac in the browser and lists the open models that fit, with memory needed and expected speed.
**Facts:** grades each model's fit from S to F · speeds are the site's own estimates · points to Ollama, LM Studio or GGUF to install the model.
**Why it matters:** running models locally is now a real option for privacy and cost. Also a good example of explaining a technical verdict to non-experts.
`llmrun.dev`

## 08 · TRILIUM NOTES
**What it is:** a free, open-source app for building a large personal knowledge base. Notes live in a deep tree, and one note can appear in several places at once.
**Facts:** rich text editor with markdown shortcuts, code notes, full-text search, note versions · desktop app or self-hosted server · maintained by the TriliumNext community.
**Why it matters:** an alternative home for the knowledge base we built in lesson 02, and a clear case of an information architecture where one item has many parents.
`opensourceprojects.dev/post/trilium` · project: `github.com/triliumnext/trilium`

## 09 · IDEOGRAM 4.6 DEV
**What it is:** an open-weight image model from Ideogram, built for editing. You give it an image and describe one change; it changes that part and keeps the rest. It also accepts reference images, or generates from text alone.
**Facts:** 9.3B parameters, about 38 GB (smaller fp8 and nf4 versions exist) · output up to 4K · weights under a non-commercial licence: commercial use only under US$1M yearly revenue.
**Why it matters:** "change one thing, keep the rest" is the interaction designers want from image AI. Check the licence before using it in client work.
`huggingface.co/ideogram-ai/Ideogram-4.6-dev`

## 10 · ICON DESIGN SKILL
**What it is:** an agent skill for Claude Code, Codex and Cursor. It matches the icons your app already uses (Lucide, Heroicons, SF Symbols…) or draws new SVG sets, and checks them on light and dark backgrounds at real UI sizes.
**Facts:** open source (MIT) · install with `npx skills add Jaksenc/icon-design -g` · includes a small tool that audits a folder of SVGs and builds a light/dark comparison page.
**Why it matters:** design rules — stroke, optical balance, contrast — written down so an agent can follow them. The same idea as DESIGN.md.
`github.com/Jaksenc/icon-design`

## 11 · FORMAI
**What it is:** a family of free, open-source desktop apps that replace subscription tools: FormVis for Photoshop, FormPath for Illustrator, FormPDF for Acrobat, and more.
**Facts:** no subscription, no account · macOS, Windows, Linux · many apps include an MCP server, so Claude Code, Codex or Cursor can drive them.
**Why it matters:** creative tools are becoming local, open and agent-ready. That changes both how we work and what clients pay for.
`formai.tools`

## 12 · GENOFFICE
**What it is:** a free, open-source office suite — documents, spreadsheets, slides, PDF — with an AI agent built in. It edits real .docx, .xlsx and .pptx files on your own computer.
**Facts:** open source (Apache-2.0, with an enterprise part under its own licence) · AI with a Genspark account or your own API key (Claude, OpenAI, Gemini, local models) · every AI edit shows as a tracked change you can roll back.
**Why it matters:** tracked changes and one-click rollback are the interface patterns that make AI edits trustworthy — worth borrowing for your own products.
`github.com/genspark-ai/genoffice`

## 13 · WHAT THEY HAVE IN COMMON — `slide-3col`
Agents drive real tools (MCP everywhere) · Local and open is catching up · Trust comes from seeing and undoing what the AI did.

---

## BLOCK 03 — MY CURRENT PROJECT
## 14 · SECTION — light · "I built *my own tool.*"
## 15 · THE IDEA — `slide-statement`
> AI lets designers write their own software.
> **So I stopped adapting my work to someone else's tool.**
## 16 · THE USUAL WAY — `slide-split`
A heuristic evaluation done in Figma or Miro: screenshots, sticky notes, arrows. Then exported to a static PDF and handed over. The findings lose their place on the screen, and nobody can open, filter or update them.
## 17 · THE SKILL — `slide-split`
UX Heuristic Evaluator, an agent skill (`mcpmarket.com/tools/skills/ux-heuristic-evaluator`). It gives the agent the method: the heuristics to check against and a severity for every problem.
## 18 · MY OWN TOOL — `slide-flow`
The real screens of the product → select a part of the screen → add a finding: the heuristic, the severity, a note → every problem stays on the screen it belongs to → the team opens the tool, not a PDF.
## 19 · LIVE DEMO — `slide-statement`
> Open the tool. **Live demo, 5 minutes.**
## 20 · WHAT IT MEANS FOR YOU — `slide-3col`
You already did it: your prototype is software you wrote with an agent · the same move works for your own tools — a review board, a research wall, a test log · build the tool when the tool shapes the work.

---

## BLOCK 04 — HANDOFF, IN SHORT
## 21 · SECTION — dark · "Handoff is a *conversation.*"
## 22 · FROM DELIVERY TO CO-PILOTING — `slide-split`
Before: a file thrown over the wall at the end. Now: designer and developer work on the same repository, and the designer stays during implementation.
## 23 · TOKENS AS SHARED LANGUAGE — `slide-split`
Your `tokens.css` is already the bridge: the same names in Figma variables and in code. A developer reads a role, not a hex value.
## 24 · WHAT A DEVELOPER NEEDS — `slide-list`
Focused, not exhaustive: the spec · DESIGN.md · tokens · the CHANGELOG · known limitations and open issues · the test findings and what was decided.
## 25 · AI-ASSISTED HANDOFF — `slide-split`
Let the agent draft the README, the technical notes and the component list from the repo. Then read every line: it describes what the code does, not what you meant.
## 26 · YOUR HANDOFF CHECKLIST — `slide-list` 2 cols
Validated prototype · tokens and variables · design documentation · technical notes, reviewed · known limitations · test findings and decisions · CHANGELOG · next steps · the traceability chain from research to prototype.

---

## BLOCK 05 — LOOKING BACK (group activity)
## 27 · SECTION — light · "From day one *to today.*"

In the room, on the wall: the same knowledge scale as lesson 01, drawn on paper, and three colours of post-its. Prepare it before the activity starts.

## 28 · THE SCALE, AGAIN — `slide-flow`
Newbie → Intermediate → Expert → Nerd. Put two dot stickers on the scale: where you were on day one, where you are today. Draw the arrow. **5 min.**

## 29 · THREE COLOURS — `slide-3col`
On your own, **10 min**, one idea per post-it:
- **Beyond what I expected** — what the course gave you that you didn't come for.
- **What I liked** — a moment, a tool, a method.
- **What I'd change** — what was missing, too fast, too slow.

## 30 · IN GROUPS — `slide-list`
Tables of 3–4, **15 min**, at the wall: group the post-its, then choose one of each colour to bring back, with one sentence on why.

## 31 · BACK TOGETHER — `slide-statement`
Each group shares its three post-its, about 3 min per group. **15 min.** Teachers answer the "what I'd change" ones.

## 32 · ONE SENTENCE — `slide-statement`
> On Monday, at work, I will…
One sentence each, round the room. **5 min.**

## 33 · PITCH PREP — `slide-list`
Test the projector connection · open the prototype at its live link · check your place in the order · 5 minutes, hard stop.

---

## AFTERNOON — PITCHES
## 34 · SECTION — dark · "Show us *what you built.*"
## 36 · THE RULE — `slide-statement`
> 5 minutes to show. 4 minutes to listen.

---

## CLOSING
## 37 · CLOSING — `slide-burst`
"Thank you." · Thirteen lessons, one product each. The wiki stays online — every lesson, every deck, every prompt.

---

*Specification for Lesson 13 — Release and Final Presentation. Full slide copy in `deck/lesson-13.html`.*
