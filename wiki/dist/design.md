# Design System — Digital Product Design in the AI Era

> Source of truth for building frontend interfaces with the course's visual language.
> Everything in this document is derived from the working system in [`deck/styles.css`](../deck/styles.css), [`deck/deck.js`](../deck/deck.js) and [`deck/deck.config.js`](../deck/deck.config.js) — same colors, same type scale, same components, translated from a 1920×1080 presentation canvas to a web interface.
>
> **Rule of thumb:** when in doubt, check the deck. The deck is the reference implementation.

---

## 1. Design principles

1. **Three colors, no more.** Black, white, and one red accent. Red is a micro-accent (dots, arrows, tags, active states) — it never fills a large surface.
2. **Type carries the composition.** No gradients, no shadows, no decorative borders. Hierarchy is built from size and weight contrast (300 vs 700), not from effects.
3. **Large white space.** Content breathes; edges are respected. Hairlines (1px, low opacity) are the only structural decoration.
4. **Dark and light are inverted mirrors.** Every component exists in both a dark-on-black and light-on-white form, with the same geometry and mirrored opacities.
5. **Restraint over embellishment.** A hover state changes a border or a text opacity — nothing moves, nothing glows.

---

## 2. Color

### 2.1 Core palette

| Token | Value | Role |
|---|---|---|
| `--red` | `#E5110A` | Accent — selection, active states, micro-labels, dots, arrows |
| `--dark` | `#0f0f0f` | Primary dark surface (not pure black) |
| `--white` | `#FFFFFF` | Primary light surface |
| `--mid` | `#888888` | Dimmed text / light eyebrows |
| `--dim` | `#555555` | Secondary body text on white |
| `--rule` | `#E0E0E0` | Hairlines on white |
| `--rule-d` | `#1E1E1E` | Hairlines on black |

### 2.2 Text on dark surfaces (opacity ramp on white)

| Opacity | Usage |
|---|---|
| `rgba(255,255,255, 1)` | Primary text, bold leads, headings |
| `rgba(255,255,255, 0.5)` | Body text |
| `rgba(255,255,255, 0.45)` | Supporting / sub text, card values |
| `rgba(255,255,255, 0.38)` | Thin-weight display lines, chrome text |
| `rgba(255,255,255, 0.32–0.35)` | Captions, source lines, light spans in headings |

### 2.3 Text on light surfaces (opacity ramp on black)

| Opacity | Usage |
|---|---|
| `#000` (solid) | Primary text, bold leads, headings |
| `rgba(0,0,0, 0.5)` | Body text |
| `rgba(0,0,0, 0.4)` | Dropdown items, secondary controls |
| `rgba(0,0,0, 0.35)` | Eyebrows, dim labels, chrome text |
| `rgba(0,0,0, 0.25–0.3)` | Thin-weight display lines, light spans |

### 2.4 Red usage rules

**Red is for:** active/selected items (`color: var(--red)` + bold), uppercase micro-tags, the 5–6px square/circular dot bullets, arrow glyphs, eyebrow labels, the progress fill on request. Selected dropdown items are red — red is the "you are here" color.

**Red is never for:** large filled buttons, full backgrounds, banners. If a surface needs emphasis, use solid `--dark` (on light) or solid `--white` (on dark).

---

## 3. Typography

### 3.1 Family and weights

```css
--f: 'Open Sans', system-ui, sans-serif;
```

- **300** — thin display lines (`.light`), the signature weight contrast
- **400** — body text
- **600** — selected/medium emphasis in controls
- **700** — headings, bold leads, tags, buttons (maximum weight — 800 exists in the webfont but is not used)

### 3.2 Type scale

| Token | Size | Line-height | Role in an interface |
|---|---|---|---|
| `--fs-section-large` | 190px | 0.88 | (deck-only) chapter splash |
| `--fs-cover-title` | 152px | 0.92 | (deck-only) cover headline |
| `--fs-closing` | 140px | 0.92 | (deck-only) closing headline |
| `--fs-burst` | 112px | 0.94 | (deck-only) visual opener |
| `--fs-heading-lg` | 68px | 1.0 | Page title (H1) |
| `--fs-heading-md` | 60px | 1.05 | Section title (H2, process pages) |
| `--fs-quote` | 64px | 1.25 | Pull-quote / key statement |
| `--fs-heading-sm` | 52px | 1.05 | Component/page heading (H2) |
| `--fs-split-panel` | 54px | 1.12 | Sidebar / panel heading |
| `--fs-agenda` | 96px | 0.92 | (deck-only) agenda heading |
| `--fs-manifesto-title` | 32px | 1.2 | Card / list-item title (H3-level) |
| `--fs-column-title` | 24px | 1.3 | Card title |
| `--fs-body` | 21px | 1.75 | Body text, card values, kv values |
| `--fs-list` | 20px | 1.65 | List items |
| `--fs-agenda-item` | 20px | 1.6 | Dense list rows |
| `--fs-body-sm` | 19px | 1.75 | Secondary body, dropdown items, controls |
| `--fs-step-name` | 21px | 1.25 | Step / item names in flows |
| `--fs-caption-lg` | 13px | 1.5 | Button text, dropdown labels, nav |
| `--fs-caption` | 12px | 1.5 | Source lines, attributions |
| `--fs-eyebrow` | 11px | 1.5 | Uppercase labels, nav chrome |
| `--fs-tag` | 10px | 1.5 | Micro-tags above cards/columns |

### 3.3 Letter-spacing

| Context | Value |
|---|---|
| Display titles (≥96px) | `-0.04em` |
| Large headings (52–68px) | `-0.025em` to `-0.03em` |
| Mid headings (32–54px) | `-0.01em` to `-0.02em` |
| Body / controls | `0` |
| Source lines | `+0.06em` |
| Uppercase tags (10–13px) | `+0.15em` to `+0.22em` |

### 3.4 The weight-contrast convention (`.light`)

The signature move of this system: a thin-weight (300) phrase inside a bold (700) heading. In interfaces, use it for page titles and empty-state statements:

```html
<h1>What you're <span class="light">actually buying.</span></h1>
```

```css
.light { font-weight: 300; }
h1 .light, h2 .light { color: rgba(0,0,0,0.3); }        /* on white  */
.s-dark h1 .light, .s-dark h2 .light { color: rgba(255,255,255,0.35); } /* on black */
```

---

## 4. Spacing and structure

| Token / rule | Value |
|---|---|
| `--pad` | 80px — outer padding of every major surface (use ~24–40px on web page frames) |
| Card grid | 3 columns, 40–52px gutter (no vertical rules) |
| Two-column list | `1fr 1fr`, 56px column gap |
| Key-value row | 120px label column + 24px gap, 28px vertical padding |
| Hairline | 1px, `--rule` on white / `--rule-d` on black / `rgba(0,0,0,0.1–0.18)` in chrome |
| Row rhythm | 26–28px vertical padding per list/manifesto row |

- Surfaces are flat `--dark` or `--white`; there are no cards with backgrounds — a "card" is a column separated by whitespace and a red micro-tag.
- The split layout (40/60) pairs a dark panel (700px wide at deck scale ≈ 36–40%) with a white content panel.

---

## 5. UI components

### 5.1 Buttons

**Primary CTA** — solid dark, no border-radius, no shadow:

```css
.btn-primary {
  background: #0f0f0f; color: #fff;
  border: 1px solid #0f0f0f;
  font: 600 var(--fs-body-sm)/1 'Open Sans', sans-serif;
  padding: 14px 20px; cursor: pointer;
}
.btn-primary:hover { background: #000; }
.btn-primary:disabled { opacity: 0.18; cursor: default; }
```

On a dark surface, invert: white background, black text.

**Secondary / ghost button** — hairline border, transparent background (this is the deck's actual button pattern, from the nav and dropdown triggers):

```css
.btn-ghost {
  background: transparent;
  border: 1px solid rgba(0,0,0,0.18);   /* rgba(255,255,255,0.25) on dark */
  color: rgba(0,0,0,0.35);              /* rgba(255,255,255,0.38) on dark */
  font: 700 var(--fs-caption-lg)/1 'Open Sans', sans-serif;
  height: 34px; padding: 0 10px;
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  cursor: pointer; transition: border-color .2s, color .2s;
}
.btn-ghost:hover { border-color: rgba(0,0,0,0.35); color: #000; }
.btn-ghost:disabled { opacity: 0.18; cursor: default; }
```

**Icon button** — square ghost, 34×34, centered glyph (arrows `←`/`→` as text glyphs, or masked SVG icons).

**Rules:** no rounded corners beyond at most 2–3px (the deck uses 3px on inline code chips); never fill a button red; disabled = opacity 0.18, not a gray fill.

### 5.2 CTA hierarchy

| Level | Treatment |
|---|---|
| Primary action (one per view) | Solid `--dark` button, white text |
| Secondary actions | Ghost button (hairline border) |
| Tertiary / inline action | Text link: body text with underline on hover, or a red `→` arrow glyph |
| Selected / active state | Red text + 700 weight (as in dropdown items) |
| Destructive | Red hairline border + red text — red outlines, never a red fill |

### 5.3 Dropdowns / selects

The deck ships a full dropdown pattern (`.dkd-*`):

- **Trigger:** ghost-button styling, `14px 20px` padding, 19px/600 label, chevron on the right
- **Chevron:** CSS-borders triangle, rotates 45°→225° on open (0.2s transition)
- **Panel:** absolutely positioned, solid `--dark` (or `--white` on light), 1px hairline border, no shadow, no radius
- **Items:** `12px 20px` padding, 19px/400, `rgba(255,255,255,0.55)` (dark) / `rgba(0,0,0,0.4)` (light); hover = full text color + `rgba(255,255,255,0.06)` wash
- **Selected item:** red text, 600 weight, prefixed with an em-dash (`— `)
- Open on click, close on outside click and Escape; scrollbars hidden (`scrollbar-width: none`)

### 5.4 Text inputs

Extrapolated from the ghost-button language (the deck has no inputs — keep them consistent):

```css
.input {
  background: transparent;
  border: 1px solid rgba(0,0,0,0.18);   /* rgba(255,255,255,0.25) on dark */
  color: #000;                            /* #fff on dark */
  font: 400 var(--fs-body)/1.5 'Open Sans', sans-serif;
  padding: 14px 20px; width: 100%;
}
.input::placeholder { color: rgba(0,0,0,0.3); }  /* rgba(255,255,255,0.32) */
.input:focus { outline: none; border-color: #000; }  /* #fff on dark */
.input:invalid { border-color: var(--red); color: var(--red); }
```

No glow, no shadow — focus is a border-color change to the full text color.

### 5.5 Tags and micro-labels

```css
.tag {
  font-size: var(--fs-tag);        /* 10px */
  font-weight: 700;
  letter-spacing: 0.2em; text-transform: uppercase;
  color: var(--red);
  display: block; margin-bottom: 28px;
}
```

Used above cards, columns and steps to name a category ("RAG", "BRIEF A", "INPUT"). The same pattern at 11px / `0.22em` is the **eyebrow** for section labels.

### 5.6 Status dot

```css
.red-dot { width: 6px; height: 6px; background: var(--red); border-radius: 50%; display: inline-block; }
```

Red circle = live/active indicator (used next to captions and panel footers). The square version (5×5px, no radius, `margin-top: 8px`) is the list bullet — see 5.8.

### 5.7 Key-value rows

For definition lists, settings, metadata:

```css
.kv-row { display: grid; grid-template-columns: 120px 1fr; gap: 24px; padding: 28px 0; }
.kv-k   { font-size: 11px; font-weight: 700; letter-spacing: .15em; text-transform: uppercase; color: var(--red); }
.kv-v   { font-size: var(--fs-body); color: rgba(0,0,0,0.5); line-height: 1.75; }
.kv-v strong { color: #000; }
```

The key column is a red uppercase micro-label; the value is body text with bold emphasis.

### 5.8 Lists

```css
li { display: flex; gap: 16px; padding: 26px 0; font-size: var(--fs-list); color: rgba(0,0,0,0.5); line-height: 1.65; }
li::before { content: ''; width: 5px; height: 5px; background: var(--red); margin-top: 8px; }
li strong { font-weight: 700; color: #000; }  /* the bold lead of each item */
```

Every item starts with a bold lead ("**Bold lead.** explanation"). Optional two-column mode: `grid-template-columns: 1fr 1fr; column-gap: 56px`.

### 5.9 Cards

A card is a column with a red tag + title + body — no background, no border:

```html
<div class="card">
  <span class="tag">MONTHLY PLAN</span>
  <h3>Coding agent</h3>
  <p>Body text at 21px…</p>
</div>
```

3-up grid with 40–52px gutters. For emphasis cards (e.g. homework/action lists) on dark surfaces, the value text drops to `rgba(255,255,255,0.45)`.

### 5.10 Steps / flow

Horizontal sequence: numbered steps (red `01` micro-tag, 21px/700 name, 19px body, 12px uppercase footer label) separated by red arrow glyphs (`→`, 13px/700). Use for wizards and multi-stage processes; 5 steps max per row.

### 5.11 Progress

- Count label: 11px/700, `letter-spacing: 0.18em`, format `NN / NN`
- Bar: 112×1px hairline (`rgba(0,0,0,0.1)` on light / `rgba(255,255,255,0.12)` on dark), fill = solid text color (or red when it marks an active request)

### 5.12 Navigation chrome

Fixed top and bottom bars (120px tall at deck scale — use 56–64px on web), transparent over the page, containing only micro-typography: logo (11px/700 uppercase, `0.22em`), section label, counter, hairline progress, ghost prev/next buttons, dropdown select, and a fullscreen icon button. All chrome text is the `--dh-text` ramp (0.35 black on light, 0.38 white on dark) and swaps with a 0.25s ease when the page background flips.

### 5.13 Icons

- Inline SVG, 24×24 viewBox, `stroke: currentColor; stroke-width: 2; stroke-linecap: round`, no fills (see `deck/icons/expand.svg`, `collapse.svg`)
- Geometric square/arrow motifs — matches the pixel/dither aesthetic
- In buttons, prefer text glyphs (`←`, `→`, `—`) over icon fonts

### 5.14 Inline code chips

```css
code {
  font-size: .85em;
  background: rgba(0,0,0,0.06);     /* rgba(255,255,255,0.08) on dark */
  padding: .15em .4em; border-radius: 3px;
}
```

---

## 6. Motion

### 6.1 Micro-interactions (UI)

| Interaction | Spec |
|---|---|
| Hover (buttons, items) | `color`/`border-color`/`background` change, **0.12–0.2s** ease |
| Focus | Border to full text color — instant, or 0.2s |
| Dropdown open/close | Chevron rotate 0.2s; panel appears/disappears without fade |
| Chrome theme flip (light↔dark page) | 0.25s ease on all chrome colors |
| Progress fill | `width` 0.3s ease |

### 6.2 Signature motion (brand moments)

The deck's identity motion — use sparingly for page transitions or brand moments, not for every interaction:

**Pixel dissolve** (between states):

```js
{ pixelSize: 40, durationMs: 400, pattern: 'random', spread: 1.0,
  direction: 0, color: 'auto', ease: 't' }  // 2 phases: cover + reveal = ~800ms total
```

**Dither background** (idle texture on dark surfaces):

```js
{ pixelSize: 8, speed: 14000, angle: 225, peak: 0.45,
  alphaDark: 10, alphaLight: 6 }  // alpha 0–255, per-dot opacity
```

For an interface, treat these as an optional brand layer — never behind body text on light surfaces.

---

## 7. Accessibility notes

- Body text opacities (`0.5` on their background) sit near the minimum for large projection/UI text — on the web, consider `--dim` (#555555) on white for long-form reading, keeping the opacity ramp for secondary text.
- Red `#E5110A` on white is ~4.6:1 — fine for bold 10–13px tags and icons; do not use it for long body copy.
- Focus states are border-color changes: keep them (plus `outline-offset`) for keyboard users — the aesthetic supports a 1px solid outline in the full text color.
- All interactive elements already carry the right ARIA patterns in the deck (`aria-expanded`, `role="listbox"`/`option`, `aria-selected`) — reuse them.

---

## 8. Do / Don't

**Do**

- Pair 300 and 700 weights inside one heading
- Use red for exactly one thing at a time per view region (the active state, the tag, the dot)
- Mirror components between light and dark with the opacity ramps in §2.2/§2.3
- Let whitespace and hairlines do the structural work

**Don't**

- Rounded corners (beyond 3px on code chips), shadows, gradients, glows
- Red-filled buttons, red banners, red backgrounds
- Bold-on-bold or italic emphasis (the system uses weight, never italics for UI emphasis)
- Center-align body text (display titles may be left- or center-aligned; reading text is left-aligned)

---

## 9. Token sheet (copy-paste)

```css
:root {
  /* color */
  --red:    #E5110A;
  --dark:   #0f0f0f;
  --white:  #FFFFFF;
  --mid:    #888888;
  --dim:    #555555;
  --rule:   #E0E0E0;
  --rule-d: #1E1E1E;

  /* font */
  --f: 'Open Sans', system-ui, sans-serif;

  /* spacing */
  --pad: 80px;             /* presentation scale — use 24–40px on web frames */

  /* type scale */
  --fs-heading-lg:   68px;  /* H1  */
  --fs-heading-md:   60px;  /* H2  */
  --fs-heading-sm:   52px;  /* H2 in components */
  --fs-quote:        64px;  /* pull-quote */
  --fs-card-title:   24px;  /* H3 / card title */
  --fs-body:         21px;
  --fs-list:         20px;
  --fs-body-sm:      19px;  /* controls, dropdowns */
  --fs-caption-lg:   13px;  /* buttons, nav */
  --fs-caption:      12px;  /* attributions */
  --fs-eyebrow:      11px;  /* uppercase labels */
  --fs-tag:          10px;  /* micro-tags */
}
```
