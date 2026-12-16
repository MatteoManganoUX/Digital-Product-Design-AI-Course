# Wiki dist — upload package

This folder is a self-contained, dependency-free build of the student wiki.
Upload **the contents of this folder** to any static host (GitHub Pages, Netlify,
S3, a plain web server) — no build step, no server-side code.

```
index.html          ← homepage (site root)
lesson-01…13.html   ← the thirteen lesson pages (description, slides where available, examples)
briefs.html         ← brief overview
brief-01.html       ← Brief 1 — Redesigning the commute
brief-02.html       ← Brief 2 — Redesigning grocery delivery
info.html           ← schedule, method, tools
wiki.css            ← the design system (implementation of design.md)
app.js              ← sidebar injection + lesson data
design.md           ← the interface design language
deck/               ← the slide decks, lessons 01–09, 12 and 13 (self-contained)
examples/           ← example research files and prompts, per lesson
```

Notes:

- Every HTML page declares `<meta charset="utf-8">` — the site renders
  em-dashes and accents correctly regardless of the host's encoding headers.
- Fonts load from Google Fonts (CDN) — everything else is local.
- The "Open the slides" button on a lesson page opens `deck/lesson-NN.html`
  in a new tab; the deck scales to the window and navigates with arrow keys.
- To add a lesson: add it to `LESSONS` in `app.js`, add a `lesson-NN.html`
  page, and rebuild this dist from the `wiki/` source
  (rewrite `../deck/` links to `deck/`, copy `deck/` and `examples/`).
- This dist is generated from `wiki/` — edit the source files, not this folder,
  and re-copy them here when you want to update the site.
