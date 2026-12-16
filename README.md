# Digital Product Design in the AI Era

A complete course on designing digital products with AI: thirteen lessons that follow one project from the first research note to a released, tested prototype.

The course follows **Spec Driven Design**: research goes into a knowledge base, the knowledge base produces specifications, and the specifications drive the prototype. Every step stays traceable to the one before it.

Everything is plain text or plain web: markdown, HTML, CSS and JavaScript. No framework, no build step, no account needed.

## Start here

- **The wiki:** open `wiki/index.html` in a browser. Every lesson has a page with what it covers, the schedule, the homework, example prompts and a reading list.
- **The slides:** open any `deck/lesson-NN.html` in a browser. Navigate with the arrow keys. PDF versions are in `deck/pdf/`.
- **The method:** read `lessons/course-design-with-ai.md`, then one chapter per phase in `lessons/`.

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
wiki/             the course website
  examples/       example prompts and research files, per lesson
  dist/           a ready-to-upload copy of the website
  design.md       the interface design language
```

The order matters. The plan and the notes are the source. The chapters come from them, the slides from the chapters, the wiki from the slides.

## How the slides work

The decks are HTML, not Keynote or PowerPoint. `deck/styles.css` holds the design tokens; `deck/deck.js` defines the slide types as web components (cover, agenda, section, list, split, statement, three columns, flow, closing). A lesson deck is only markup. See `deck/DECK-SYSTEM.md` to build a new one.

Each deck from lesson 04 on started as a specification (`lesson-NN.spec.md`): the structure, the content of every slide, written before the slides.

## Publishing the wiki

`wiki/dist/` is self-contained. Upload its contents to any static host, such as GitHub Pages or Netlify. See `wiki/dist/README.md`.

## Credits

Course created by Alberto Andreetto, Edoardo Torda and Federico Rivera. The Spec Driven Design method comes from Edoardo Torda's article series, included in `knowledge-base/articles/`.

## Licence

[CC BY-NC 4.0](LICENSE). You can read, download, share and adapt this material, as long as you credit the authors and do not use it for commercial purposes.
