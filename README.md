# Digital Product Design in the AI Era

A complete course on designing digital products with AI: thirteen lessons that follow one project from the first research note to a released, tested prototype.

The course follows **Spec Driven Design**: research goes into a knowledge base, the knowledge base produces specifications, and the specifications drive the prototype. Every step stays traceable to the one before it.

Everything is plain text or plain web: markdown, HTML, CSS and JavaScript. No framework, no build step, no account needed.

## Start here

- **The wiki:** online at [alberto-andreetto.github.io/Digital-Product-Design-AI-Course](https://alberto-andreetto.github.io/Digital-Product-Design-AI-Course/), or open `wiki/index.html` in a browser. Every lesson has a page with what it covers, the schedule, the homework, example prompts and a reading list.
- **The slides:** open any `deck/lesson-NN.html` in a browser. Navigate with the arrow keys. PDF versions are in `deck/pdf/`.
- **The method:** read `lessons/course-design-with-ai.md`, then one chapter per phase in `lessons/`.
- **The skills:** run your own project with the method, guided by Claude, phase by phase. See [Design a project with the skills](#design-a-project-with-the-skills).

## The lessons

| # | Lesson | Duration | Slides | Chapter |
|---|---|---|---|---|
| 01 | Introduction | 6h | yes | [00 Introduction](lessons/00-introduction.md) |
| 02 | Ingestion | 3h | yes | [01 Ingestion](lessons/01-ingestion.md) |
| 03 | Research Lab | 3h | yes | [01 Ingestion](lessons/01-ingestion.md) |
| 04 | Synthesis | 3h | yes | [02 Synthesis](lessons/02-synthesis.md) |
| 05 | Ideation Lab | 3h | yes | [02 Synthesis](lessons/02-synthesis.md) |
| 06 | Specification | 3h | yes | [03 Specification](lessons/03-specification.md) |
| 07 | Scaffolding | 3h | yes | [04 Scaffolding](lessons/04-scaffolding.md) |
| 08 | Direction | 3h | yes | [05 Direction](lessons/05-direction.md) |
| 09 | Implementation | 3h | yes | [06 Implementation](lessons/06-implementation.md) |
| 10 | Refinement | 3h | no, explained on the wiki page | [07 Refinement](lessons/07-refinement.md) |
| 11 | Refinement Lab | 3h | no, explained on the wiki page | [07 Refinement](lessons/07-refinement.md) |
| 12 | User test and Handoff | 3h | yes | [08 Consolidation](lessons/08-consolidation.md), [09 Validation](lessons/09-validation.md) |
| 13 | Release and Final Presentation | 6h | yes | [10 Release](lessons/10-release.md) |

Students choose one of two briefs and carry it through the whole course: redesigning the commute, or redesigning grocery delivery for a supermarket chain.

## What's in the repository

```
knowledge-base/   the source: the course plan, concept notes, articles, templates
  plan.md         every lesson's goal, principle, blocks and durations
  01-Notes/       one note per concept of the method
  articles/       the Spec Driven Design article series
lessons/          one chapter per phase of the method
deck/             the slides
  lesson-NN.html  one deck per lesson, written as web components
  lesson-NN.spec.md  the specification each deck was built from
  templates/      one preview per slide type
  pdf/            every deck exported to PDF, one page per slide
  DECK-SYSTEM.md  how the slide system works
skills/           Claude skills that guide a project through the method, one per phase
.claude/skills    a link to skills/, so Claude Code finds them in this repo
.claude-plugin/   makes the repo installable as a Claude Code plugin
wiki/             the course website
  examples/       example prompts and research files, per lesson
  dist/           a ready-to-upload copy of the website
  design.md       the interface design language
```

The order matters. The plan and the notes are the source. The chapters come from them, the slides from the chapters, the wiki from the slides.

## Design a project with the skills

`skills/` turns the course into a set of Claude skills: instructions Claude loads on its own when they fit what you ask. Together they run a complete design project with Spec Driven Design, from the first research note to the handoff.

The skills are built for learning, not for outsourcing. At every phase Claude asks you for the key thinking — the research questions, the touchpoints you see, the concept you choose, the edge cases, the references you keep — and then helps you execute. You often work by hand first and compare with the agent afterwards: the difference is the lesson. After every phase Claude stops, shows what was produced and waits for your approval before moving on.

| Phase | Skill | What you end up with |
|---|---|---|
| Setup and routing | `design-project` | `brief.md`, `PROJECT.md` (status, decisions, open questions) |
| 1 Ingestion | `sdd-ingestion` | research plan, notes, verbatim transcripts, index |
| 2 Synthesis | `sdd-synthesis` | touchpoints, features and user stories, each traced to a quote |
| Ideation | `sdd-ideation` | How-Might-We questions, concepts, a concept with a reduced feature set |
| 3 Specification | `sdd-specification` | one spec unit per behaviour, stress-tested |
| 4 Scaffolding | `sdd-scaffolding` | `AGENTS.md` and a greybox prototype in plain web components |
| 5 Direction | `sdd-direction` | annotated moodboard and `DESIGN.md` |
| 6 Implementation | `sdd-implementation` | tokens, styled components, `CHANGELOG.md` |
| 7 Refinement | `sdd-refinement` | refined prototype and a record of every change |
| 8–9 Consolidation and Validation | `sdd-validation` | test script, peer test, report, backlog, one checked fix |
| 10 Release | `sdd-release` | the handoff package and the traceability chain |

You never need to call a phase skill by name. Start with `design-project`; it knows where you are and sends you to the next phase. The folder layout, the IDs (`TP-01`, `US-01`, `SU-01`…) and the conventions are in `skills/design-project/references/conventions.md`.

### How to use them

1. Open Claude Code (in the terminal, or as the agent in an editor such as Zed or VS Code).
2. Describe what you want to design, in your own words. For example:

   > I want to design an app that helps people reduce food waste.

3. Claude starts `design-project`: it helps you narrow the idea into a three-sentence brief, asks about your constraints and creates the project folder with `PROJECT.md`.
4. Work through the phases. When a phase is ready, review the files and reply **approved** — or say what to change. To pick up later, ask "where am I in my project?".

Some steps happen away from the computer: the interviews in Ingestion and the user test in Validation. Claude prepares you, waits, and works with what you bring back.

### Use them in a separate project

Your design project should live in its own folder, not inside this repository.

**Install as a plugin** (recommended). In Claude Code, run:

```
/plugin marketplace add alberto-andreetto/Digital-Product-Design-AI-Course
/plugin install spec-driven-design@digital-product-design-ai-course
```

The skills are then available in every project. To get new versions, run `/plugin marketplace update digital-product-design-ai-course`.

**Or copy the folders** where Claude Code can find them:

- **For all your projects** — install them once in your user folder:

  ```bash
  git clone https://github.com/alberto-andreetto/Digital-Product-Design-AI-Course.git
  mkdir -p ~/.claude/skills
  cp -R Digital-Product-Design-AI-Course/skills/* ~/.claude/skills/
  ```

- **For one project only** — copy them into that project, so anyone who opens it gets them too:

  ```bash
  mkdir -p my-project/.claude/skills
  cp -R Digital-Product-Design-AI-Course/skills/* my-project/.claude/skills/
  ```

To update copied skills, pull this repository and copy them again.

Then open Claude Code in your project folder and describe what you want to design.

On Windows, copy the folders the same way (for example with File Explorer) into `%USERPROFILE%\.claude\skills`. The `.claude/skills` link inside this repository may not work there, so copy rather than rely on it.

### Use them in the Claude app

Each skill is uploaded as its own zip file. Download the eleven zips from the [latest release](https://github.com/alberto-andreetto/Digital-Product-Design-AI-Course/releases/latest), or build them yourself, with the skill folder at the top level of each zip:

```bash
cd skills
mkdir -p ../skill-zips
for d in */; do zip -r "../skill-zips/${d%/}.zip" "$d"; done
```

Upload every zip from the Skills section of the app's settings — all eleven, because `design-project` hands over to the others by name. The app does not keep files between conversations, so download your project files at the end of each phase and upload `PROJECT.md` and the phase inputs when you continue. For a project that runs over weeks, Claude Code is the more comfortable choice.

## How the slides work

The decks are HTML, not Keynote or PowerPoint. `deck/styles.css` holds the design tokens; `deck/deck.js` defines the slide types as web components (cover, agenda, section, list, split, statement, three columns, flow, closing). A lesson deck is only markup. See `deck/DECK-SYSTEM.md` to build a new one.

Each deck from lesson 04 on started as a specification (`lesson-NN.spec.md`): the structure, the content of every slide, written before the slides.

## Publishing the wiki

The wiki is published with GitHub Pages straight from `main`: every push updates [the site](https://alberto-andreetto.github.io/Digital-Product-Design-AI-Course/). The root `index.html` sends visitors to `wiki/`, and `.nojekyll` makes GitHub serve the files as they are.

To host it elsewhere, `wiki/dist/` is a self-contained copy: upload its contents to any static host, such as Netlify. See `wiki/dist/README.md`. Keep it in sync with `wiki/` when you change the wiki.

## Credits

Course created by Alberto Andreetto, Edoardo Torda and Federico Rivera. The Spec Driven Design method comes from Edoardo Torda's article series, included in `knowledge-base/articles/`.

## Licence

[CC BY-NC 4.0](LICENSE). You can read, download, share and adapt this material, as long as you credit the authors and do not use it for commercial purposes.
