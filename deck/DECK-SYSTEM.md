# Deck System — Digital Product Design in the AI Era

> Read this document at the start of any chat that involves the slide deck.
> It describes the full architecture, every component, and how to build new lessons.

---

## File structure

```
deck/
  styles.css          ← single source of truth for all visual design
  deck.js             ← web component definitions + navigation
  lesson-01.html      ← lesson deck (HTML only, no JS/CSS inline)
  lesson-02.html      ← (add as needed)
  templates/
    slide-cover.html
    slide-agenda.html
    slide-section.html
    slide-list.html
    slide-split.html
    slide-statement.html
    slide-3col.html
    slide-flow.html
    slide-manifesto.html
    slide-burst.html
    slide-closing.html
```

Each file in `templates/` is a standalone preview of one slide type.
Open it in a browser to review and edit that type in isolation.

---

## How it works

- **`styles.css`** defines all design tokens (colors, spacing, font) and every slide type's layout.
- **`deck.js`** defines 11 custom elements (`<slide-cover>`, `<slide-list>`, etc.) using the Web Components API (no shadow DOM — styles from `styles.css` apply directly). It also injects the navigation chrome automatically.
- **`lesson-XX.html`** contains only HTML — a `<div class="deck">` with component tags inside. No inline CSS, no inline JS.

Changing a color or font in `styles.css` updates every lesson instantly.

---

## Design tokens (in `styles.css` `:root`)

| Token      | Value     | Role                        |
|------------|-----------|-----------------------------|
| `--black`  | `#0A0A0A` | Primary dark background     |
| `--white`  | `#FFFFFF` | Primary light background    |
| `--red`    | `#E5110A` | Accent — used sparingly     |
| `--mid`    | `#888888` | Dimmed text / light eyebrow |
| `--dim`    | `#555555` | Body text on white          |
| `--rule`   | `#E0E0E0` | Rule lines on white         |
| `--rule-d` | `#1E1E1E` | Rule lines on black         |
| `--pad`    | `80px` | Global slide padding (1920×1080 base) |
| `--f`      | `'Open Sans', system-ui` | Font stack         |

---

## Component reference

### `<slide-cover>`
Opening slide. Black background, large heading bottom-left, lesson tag top-right.

```html
<slide-cover lesson="Lesson 01" bottom-text="Subtitle line">
  <span slot="headline">
    <span class="light">Thin line</span>
    Bold line
  </span>
</slide-cover>
```

---

### `<slide-agenda>`
Session outline. White background, two-column ruled grid.
`<ag-item>`s are listed **column-major** — left column top→bottom first, then the right column; the component interleaves them into the grid automatically.

```html
<slide-agenda title="Today.">
  <ag-item num="01" label="Topic" desc="Subtitle"></ag-item>
  <ag-item num="02" label="Topic" desc="Subtitle"></ag-item>
  <!-- Even number of items recommended. Use empty <ag-item> to keep parity. -->
</slide-agenda>
```

---

### `<slide-section>`
Topic separator. Two variants: `dark` (default, black bg) and `light` (white bg).

```html
<!-- Dark (default) — one desc column -->
<slide-section label="Section 01">
  <span slot="title">Welcome.</span>
  <span slot="desc">Body text.</span>
</slide-section>

<!-- Light — two desc columns -->
<slide-section variant="light" label="Section 02">
  <span slot="title">Topic <span class="light">name.</span></span>
  <span slot="desc">Left column text.</span>
  <span slot="desc-right">Right column text.</span>
</slide-section>
```

---

### `<slide-list>`
Heading + ruled arrow list. Two variants: `light` (default) and `dark`.
Ideal for 4–5 items. Use `<strong>` for the bold lead in each `<li>`.

```html
<slide-list label="01 — Section" variant="light">
  <span slot="title">Heading <span class="light">thin part</span></span>
  <li><strong>Bold lead.</strong> Explanation sentence.</li>
  <li><strong>Bold lead.</strong> Explanation sentence.</li>
</slide-list>
```

---

### `<slide-split>`
40% black left / 60% white right. Key-value table on the right.
Best for concepts with a concrete title + 4 definition rows.

```html
<slide-split label="Section — Topic">
  <span slot="left-title">
    Heading <span class="light">thin part.</span>
  </span>
  <kv-row key="Label">Value text. <strong>Bold emphasis.</strong></kv-row>
  <kv-row key="Label">Value text.</kv-row>
</slide-split>
```

Key label should be ≤ 8 characters for the column to fit cleanly.

---

### `<slide-statement>`
Single important quote. Black background. Use sparingly — once per conceptual block.

```html
<slide-statement label="Section — Topic" source="Attribution">
  <span slot="quote">
    Main statement.
    <span class="light">Secondary clause in thin weight.</span>
  </span>
</slide-statement>
```

Keep the quote under ~30 words for legibility at projection scale.

---

### `<slide-3col>`
Three-column comparison or taxonomy. Two variants: `light` (default) and `dark`.

```html
<slide-3col label="Section" variant="dark">
  <span slot="title">Heading <span class="light">thin part.</span></span>
  <col-item tag="Label A">
    <h3>Column title</h3>
    <p>Body text for this column.</p>
  </col-item>
  <col-item tag="Label B">…</col-item>
  <col-item tag="Label C">…</col-item>
</slide-3col>
```

Always use exactly 3 `<col-item>` children.

---

### `<slide-flow>`
Horizontal process diagram. White background. Max 5 steps for 16:9.
Arrows between steps are injected automatically.

```html
<slide-flow label="Section — Topic">
  <span slot="title">Process heading.</span>
  <flow-step num="01" name="Step Name" label="Input">Body description.</flow-step>
  <flow-step num="02" name="Step Name" label="Output">Body description.</flow-step>
</slide-flow>
```

---

### `<slide-manifesto>`
Numbered principles. Black background. 4 items is the comfortable maximum.
Leave inner text empty for a more punchy, minimal layout.

```html
<slide-manifesto label="Section — Topic">
  <mn-item num="I"  title="Complete principle sentence.">Optional supporting explanation.</mn-item>
  <mn-item num="II" title="Complete principle sentence.">Optional supporting explanation.</mn-item>
</slide-manifesto>
```

---

### `<slide-burst>`
White background with animated red radiating-lines canvas on the right.
Use as a visual section opener. Text is constrained to 58% width to avoid overlapping the graphic.

```html
<slide-burst label="Section 04">
  <span slot="title"><span class="light">Thin line</span>Bold line.</span>
  <span slot="desc">Short descriptive paragraph (1–2 sentences).</span>
</slide-burst>
```

---

### `<slide-closing>`
Last slide of every lesson. Black background. Always 3 homework/action cards.

```html
<slide-closing eyebrow="Course — Lesson N">
  <span slot="title">Before <span class="light">next session.</span></span>
  <closing-card label="Homework A">Task description.</closing-card>
  <closing-card label="Homework B">Task description.</closing-card>
  <closing-card label="Homework C">Task description.</closing-card>
</slide-closing>
```

---

## Creating a new lesson

1. Copy `lesson-01.html` → `lesson-02.html`
2. Update the `<title>` tag
3. Replace the content inside `<div class="deck">` using the component API above
4. Open in browser — navigation injects automatically

**Do not** add `<style>` or `<script>` tags inside lesson files. All styling goes in `styles.css`, all logic in `deck.js`.

---

## Modifying a slide type

1. Open the corresponding file in `templates/` to review it in isolation
2. Edit the CSS class in `styles.css` (search for the class name e.g. `.s-list`)
3. Reload any template or lesson file — changes are immediate

**Do not** put per-lesson overrides in lesson HTML files. If a layout needs a new variation, add a new CSS class in `styles.css` and a new `variant` attribute in the component in `deck.js`.

---

## Adding a new slide type

1. Add the CSS in `styles.css` following the existing naming pattern (`.s-typename`)
2. Add the web component class in `deck.js` following the existing pattern
3. Register it in the `components` map at the bottom of `deck.js`
4. Create `templates/slide-typename.html` with a usage example and the API comment block

---

## Typography convention

Use `<span class="light">` inside headings for Inter 300 weight contrast.
This creates the mixed-weight typographic style that runs throughout the deck.

```html
<h2><span class="light">Thin opener</span>Bold main.</h2>
<h1><span class="light">Digital Product Design</span>in the AI Era</h1>
```

---

## Visual style reference

Visual style:
- Font: Open Sans (300 and 800 weights create the contrast)
- Red (`#E5110A`) used only as micro-accents: dots, arrows, eyebrow labels
- Large white space — let type carry the composition
- No decorative borders or gradients
- Black and white alternate across sections; red never dominates a full slide
